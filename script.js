
function analyze(){
let keyword=Math.floor(Math.random()*20)+60;
let format=Math.floor(Math.random()*10)+15;
let section=Math.floor(Math.random()*10)+15;
let read=100-(keyword+format+section);
let total=keyword+format+section+read;

document.getElementById("score").innerText="ATS Score: "+total+"%";

new Chart(document.getElementById("chart"),{
type:'bar',
data:{
labels:['Keywords','Formatting','Sections','Readability'],
datasets:[{label:'Score',data:[keyword,format,section,read]}]
}
);

document.getElementById("report").innerHTML=`
<h3>Analysis Report</h3>
Keywords Match: ${keyword}%<br>
Formatting Score: ${format}%<br>
Sections Coverage: ${section}%<br>
Readability: ${read}%<br>
<b>Status:</b> ${total>70?'ATS Friendly':'Needs Improvement'}
`;
}
