const projects = [
{
title:"Hospital Management System",
description:"Java based project for hospital automation"
},
{
title:"Portfolio Website",
description:"Full stack personal portfolio"
},
{
title:"Library Management",
description:"Database project using MySQL"
}
];

let output = "";
projects.forEach(project=>{
output += `
<div class="project-card">
<h3>${project.title}</h3>
<p>${project.description}</p>
</div>
`;
});

document.getElementById("projects-container").innerHTML = output;