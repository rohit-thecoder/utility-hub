import {test} from "node:test";
import assert from "node:assert/strict";
import { calculateCore, fitDimensions, engagementRate, captionDraft, uniqueOutputName } from "../src/lib/coreQuality";
test("core calculator scenarios and invalid inputs",()=>{
 assert.match(calculateCore("percentage-calculator","200","15",""),/^30\.00/);
 assert.match(calculateCore("gst-calculator","100","18",""),/118\.00/);
 assert.match(calculateCore("emi-loan-calculator","1200","0","1"),/100\.00/);
 assert.match(calculateCore("emi-loan-calculator","100000","12","1"),/8884\.88/);
 assert.match(calculateCore("sip-mutual-fund-calculator","100","0","1"),/1200\.00/);
 assert.match(calculateCore("compound-interest-fd-calculator","1000","12","1"),/1126\.83/);
 for(const value of ["","Infinity","-1","NaN"])assert.throws(()=>calculateCore("percentage-calculator",value,"10",""));
 assert.throws(()=>calculateCore("emi-loan-calculator","100","12","0"));
 assert.throws(()=>calculateCore("not-implemented","100","12","1"));
});
test("resize maintains aspect ratio",()=>{assert.deepEqual(fitDimensions(1600,1200,"800"),{width:800,height:600});assert.deepEqual(fitDimensions(600,1200,"300"),{width:150,height:300});assert.throws(()=>fitDimensions(100,100,"0"));});
test("social drafts and engagement validation",()=>{assert.ok(Math.abs(engagementRate("100","5","2")-7)<1e-10);assert.throws(()=>engagementRate("0","5","2"));assert.throws(()=>engagementRate("100","-1","2"));assert.notEqual(captionDraft("gardening","Friendly tone","instagram-caption-generator"),captionDraft("gardening","Professional tone","instagram-caption-generator"));assert.throws(()=>captionDraft(" ","Friendly tone",""));});
test("duplicate export names are not overwritten",()=>{const used=new Set<string>();assert.equal(uniqueOutputName("photo.png",used),"photo.png");assert.equal(uniqueOutputName("photo.png",used),"photo-2.png");});
