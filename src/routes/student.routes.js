const express = require('express')
const studentController = require('../controllers/student.controller.js')
const Checktoenadmin = require('../middlewares/auth.middileware.js')
const validitionstudent = require('../middlewares/studentvalidation.middleware.js')

const multer = require('multer')

const upload = multer({
    storage : multer.memoryStorage()
})

const router = express.Router()


router.post("/create-student",
    Checktoenadmin.middlewarechecktoenadmin,
    upload.single("image"),
    validitionstudent.registerStudentValidationRules,
    studentController.createStudent
)

router.get('/:id',
    Checktoenadmin.middlewarechecktoenadmin,
    studentController.displayStudent
)

router.patch('/update-student/:id',
    Checktoenadmin.middlewarechecktoenadmin,
    studentController.updateStudent)

router.put('/upadate-student-all-info/:id',
    studentController.updateallinformation
)

router.delete('/delete-student/:id',
    Checktoenadmin.middlewarechecktoenadmin,
    studentController.deleteStudent
)



module.exports = router