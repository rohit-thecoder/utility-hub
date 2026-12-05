export function testRegex(input: string): Promise<string> {
  const [pattern="",...lines] = input.split("\n");
  const text=lines.join("\n");
  if(!pattern || pattern.length>500 || text.length>50000) return Promise.reject(Error("Enter a pattern of 1–500 characters and up to 50,000 test characters."));
  const source = 'self.onmessage=({data})=>{try{const re=new RegExp(data.pattern,"gi");const results=[];for(const match of data.text.matchAll(re)){results.push("#"+(results.length+1)+": "+match[0]+" at "+match.index);if(results.length>=1000)break;}self.postMessage({result:results.length?results.join("\\n")+(results.length===1000?"\\nResults capped at 1000.":""):"No matches found."});}catch(e){self.postMessage({error:e.message});}}';
  return new Promise((resolve,reject)=>{
    const url=URL.createObjectURL(new Blob([source],{type:"text/javascript"}));
    let worker: Worker;
    try { worker=new Worker(url); } catch(error){URL.revokeObjectURL(url);reject(error);return;}
    const timer=window.setTimeout(()=>{cleanup();reject(Error("Pattern exceeded the execution time limit. Simplify the regular expression."));},1500);
    function cleanup(){window.clearTimeout(timer);worker.terminate();URL.revokeObjectURL(url);}
    worker.onmessage=event=>{cleanup();if(event.data.error)reject(Error(event.data.error));else resolve(String(event.data.result));};
    worker.onerror=()=>{cleanup();reject(Error("Regex worker could not run in this browser."));};
    worker.postMessage({pattern,text});
  });
}
