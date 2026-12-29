# Internship_Backend_project
i want to create a student management project in backend 



23/12/26

craete a server and cluster and conect with database and admin are register with validation 

alos perform login operation


28/12/26

preform get,patch,put Rest api impliment,
apply a token and porform validation and create middleware


29/12/26

perform delete a Rest api impliment


### Student Management APIs

**Base URL:** `http://localhost:3000`

**1. Create Student**
- **Method:** POST
- **Endpoint:** `/api/student/create-student`
- **Description:** Creates a new student record with the provided student details.

**2. Get Students**
- **Method:** GET
- **Endpoint:** `/api/student/:id`
- **Description:** Retrieves student records using pagination with skip and limit parameters.

**3. Update Student Information (PATCH)**
- **Method:** PATCH
- **Endpoint:** `/api/student/update-student/:id`
- **Description:** Updates specific fields of an existing student record.

**4. Update Complete Student Information (PUT)**
- **Method:** PUT
- **Endpoint:** `/api/student/upadate-student-all-info/:id`
- **Description:** Updates all information of an existing student record.

**5. Delete Student**
- **Method:** DELETE
- **Endpoint:** `/api/student/delete-student/:id`
- **Description:** Deletes a student record using the student ID.
