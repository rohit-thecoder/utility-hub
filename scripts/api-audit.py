"""Bounded API checks. No paid caption/transcription calls without explicit fixture URLs/files."""
import argparse, json, urllib.request, urllib.error, os
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument("--base",default="http://127.0.0.1:3000")
p.add_argument("--live",action="store_true")
p.add_argument("--report",default="api-audit.json")
a=p.parse_args()
base=a.base.rstrip("/")
report=[]
def request(path,payload=None):
    data=None if payload is None else json.dumps(payload).encode()
    req=urllib.request.Request(base+path,data=data,headers={"Content-Type":"application/json","User-Agent":"QuiikTool-QA/1.0"})
    try:
        with urllib.request.urlopen(req,timeout=30) as response:
            return response.status,response.read(),response.headers
    except urllib.error.HTTPError as e:
        return e.code,e.read(),e.headers
def check(name,path,status,payload=None,validator=None):
    try:
        code,body,headers=request(path,payload)
        if code!=status: raise ValueError(f"Expected HTTP {status}; got {code}")
        if validator: validator(body,headers)
        report.append({"name":name,"status":"passed","http":code})
    except Exception as e:
        report.append({"name":name,"status":"failed","error":str(e)})
def json_error(body,headers):
    assert isinstance(json.loads(body).get("error"),str),"Expected an error message"
def ping(body,headers):
    assert "ip" in json.loads(body)
def download(body,headers):
    assert len(body)==512*1024 and "application/octet-stream" in headers.get("Content-Type","")
def metadata(body,headers):
    result=json.loads(body)
    assert result.get("id")=="jNQXAC9IVRw" and result.get("title") and isinstance(result.get("tags"),list) and result.get("source")=="YouTube Data API"
def caption(body,headers):
    result=json.loads(body)
    assert isinstance(result.get("caption"),str) and result["caption"].strip()
check("YouTube rejects malformed input","/api/youtube-meta?url=invalid",400,validator=json_error)
check("social caption rejects malformed input","/api/social-caption",400,{"url":"https://example.com"},json_error)
check("transcript rejects malformed input","/api/youtube-transcript",400,{"url":"invalid"},json_error)
check("retired media endpoint","/api/authorized-media",410,{},json_error)
check("network ping","/api/network-check",200,validator=ping)
check("network download fixture","/api/network-check?mode=download",200,validator=download)
if a.live:
    check("real YouTube public metadata","/api/youtube-meta?url=jNQXAC9IVRw",200,validator=metadata)
    for provider in ("INSTAGRAM","FACEBOOK"):
        url=os.environ.get(provider+"_QA_URL")
        if url: check(provider+" real permitted caption fixture","/api/social-caption",200,{"url":url},caption)
        else: report.append({"name":provider+" live caption","status":"not_verified","reason":"No permitted public caption fixture supplied"})
    report.append({"name":"Groq real transcription","status":"not_verified","reason":"Requires an authorized short speech audio fixture; no paid request automatically made"})
else:
    check("missing local YouTube provider configuration","/api/youtube-meta?url=jNQXAC9IVRw",503,validator=json_error)
Path(a.report).write_text(json.dumps(report,indent=2))
for row in report: print(row)
raise SystemExit(any(row["status"]=="failed" for row in report))
