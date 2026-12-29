const studentModel = require('../modules/student.module.js');
const uploadfile = require('../services/storage.service.js');
const generateRollNo = require('../utils/generateRollNo.js');

async function createStudent(req, res) {
    try {
        const file = req.file;
        const { name, email, department, year } = req.body;

        if (!file) {
            return res.status(400).json({
                message: "Please upload an image"
            });
        }

        const rollNo = await generateRollNo();

        const result = await uploadfile(file.buffer);

        const student = await studentModel.create({
            image: result.url,
            rollNo,
            name,
            email,
            department,
            year
        });

        return res.status(201).json({
            message: "Student added successfully",
            student
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Student registration failed",
            error: error.message
        });
    }
}

async function displayStudent(req,res){
    const id = req.params.id

    const student = await studentModel.find().skip(id*10).limit(10)
    res.status(200).json({
        message :"all student feacth",
        student
    })
}

async function updateStudent(req,res){
    try{
        const id = Number(req.params.id)
        const {name,email,department,year} = req.body

        const updatedata = {}

        if(name !== undefined){
            updatedata.name = name
        }
        if(email !== undefined){
            updatedata.name = name
        }
        if(department !== undefined){
            updatedata.name = name
        }
        if(year !== undefined){
            updatedata.name = name
        }

        if(Object.keys(updatedata).length == 0){
            return res.status(400).json({
                message : "plz provide any update detiles"
            })
        }
        const student = await studentModel.findOneAndUpdate(
            {rollNo : id},
            {$set : updatedata},
            {new : true,runValidators:true}
        )

        if(!student){
            return res.status(404).json({
                message:"Student not found"
            })
        }
        return res.status(200).json({
            message:"student update successfully",
            student
        })
    }
    catch(error){
        return res.status(500).json({
            message : "update failed",
            error : error.message
        })
    }
}

async function updateallinformation(req,res){
    try{
    const id = Number(req.params.id)
    const {name,email,department,year} = req.body
    if(!name || !email || !department || !year === undefined){
        return res.status(409).json({
            message : "enter all informaton"
        })
    }
    const student = await studentModel.findOneAndUpdate(
        {rollNo : id},
        {$set :{
            name,email,department,year
        }},
        {new:true,runValidators:true}
    )
    if(!student){
        return res.status(404).json({
            message : "Student not found"
        })
    }
    res.status(200).json({
        message:"update successfully",
        student
    })
}catch(error){
    res.status(404).json({
        message:"upade filed",
        error : error.message
    })
}
}

async function deleteStudent(req,res){
    id = req.params.id
    const student = await studentModel.findOneAndDelete({
        rollNo : id
    })
    if(!student){
        res.status(409).json({
            message:"student roll no not found"
        })
    }
    res.status(200).json({
        message : "delete a student",
        student
    })
}

module.exports = { createStudent,displayStudent,updateStudent,updateallinformation,deleteStudent };