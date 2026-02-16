
let students=[];
let editIndex=null;

const form=document.getElementById("studentForm");
const table=document.getElementById("studentTable");

form.addEventListener("submit",function(e){
    e.preventDefault();

    const student={
        names:names.value,
        phone:phone.value,
        father:father.value,
        date:date.value,
        course:course.value,
        branch:branch.value,
        batch:batch.value
    };
    
    if(editIndex===null){
        students.push(student);

    }else{
        students[editIndex]=student;
        editIndex=null;
    }
    form.reset();
    renderTable();
});

function renderTable(){
    table.innerHTML="";

    students.forEach((stu,index)=>{
        const row=`
         <tr>
                    <td>${stu.names}</td>
                    <td>${stu.phone}</td>
                    <td>${stu.father}</td>
                    <td>${stu.date}</td>
                    <td>${stu.course}</td>
                    <td>${stu.branch}</td>
                    <td>${stu.batch}</td>
                    <td>
                    <button class="action-btn edit" onclick="editStudent(${index})">Edit</button>
                    <button class="action-btn delete" onclick="deleteStudent(${index})">Delete</button>
                    </td>
                </tr>
        `;
        table.innerHTML+=row;
    });
}

function editStudent(index){
    const stu=students[index];
     
    names.value=stu.names;
    phone.value=stu.phone;
    father.value=stu.father;
    date.value=stu.date;
    course.value=stu.course;
    branch.value=stu.branch;
    batch.value=stu.batch;

    editIndex=index;

}
function deleteStudent(index){
    if(confirm("Are you sure?")){
        students.splice(index,1);
        renderTable();
    }
}