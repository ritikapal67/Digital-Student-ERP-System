import fs from "fs";import path from "path";import {fileURLToPath} from "url";import bcrypt from "bcryptjs";import {db,logActivity} from "./db.js";
const __filename=fileURLToPath(import.meta.url),__dirname=path.dirname(__filename),uploads=path.join(__dirname,"../uploads");fs.mkdirSync(uploads,{recursive:true});fs.writeFileSync(path.join(uploads,"demo-welcome-note.txt"),`EduSphere Demo Note\n\nThis file proves the notes upload/download flow is working.\nReplace it with your institute's real academic material.\n`);
const add = db.prepare(
    `INSERT INTO users(role,name,email,password_hash,phone) VALUES(?,?,?,?,?)`
  );
  
  const admin = add.run(
    "ADMIN",
    "Dr. Ritika Pal",
    "admin@edusphere.local",
    bcrypt.hashSync("Admin@12345", 10),
    "+91 90000 10000"
  );
  
  const teacher = add.run(
    "TEACHER",
    "Rahul Sharma",
    "teacher@edusphere.local",
    bcrypt.hashSync("Teacher@12345", 10),
    "+91 90000 10001"
  );
  
  const student = add.run(
    "STUDENT",
    "Ritika Pal",
    "student@edusphere.local",
    bcrypt.hashSync("Student@12345", 10),
    "+91 90000 10002"
  );
  
  const student2 = add.run(
    "STUDENT",
    "Dhanshree Wankhede",
    "dhanshree@edusphere.local",
    bcrypt.hashSync("Student@12345", 10),
    "+91 90000 10003"
  );
  
  const teacher2 = add.run(
    "TEACHER",
    "Neha Kulkarni",
    "neha@edusphere.local",
    bcrypt.hashSync("Teacher@12345", 10),
    "+91 90000 10004"
  );