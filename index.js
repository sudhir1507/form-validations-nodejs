const express=require("express")
const app=express()
const {body,validationResult}=require("express-validator")

app.set('view engine','ejs');
app.use(express.json())
app.use(express.urlencoded({extended:false}))

var validationRegistration=[
    body('username')
    .notEmpty().withMessage("Username is required.")
    .isLength({min:3}).withMessage("Username must be atleast 3 charcters long.")
    .trim()
    .isAlpha().withMessage("Username must contain only letters")
    .custom(value=>{
        if(value=== 'admin'){
            throw new Error("Username 'admin' is not allowed" )
        }
        return true
    })
    .customSanitizer(value=>value.toLowerCase()),
    body('useremail')
    .isEmail().withMessage("Please provide a valid Email Id")
    .normalizeEmail(),
    body('userpass')
    .isLength({min:5,max:10}).withMessage("Password must between 5 to 10 character long.")
    .isStrongPassword().withMessage("Password must be strong."),
    body('userage')
    .isNumeric().withMessage("Age must be numeric.")
    .isInt({min:18}).withMessage("Age must be atleast 18 years old."),
    body('usercity')
    .notEmpty().withMessage("Please select the city.")
    .isIn(['Mumbai','Pune','Delhi','Banglore','Hyderabad'])
    .withMessage("City must be Mumbai,Pune,Delhi,Banglore,Hyderbad"),
]

app.get('/myform', (req, res) => {
    res.render('myform',{errors:0});
});

app.post('/saveform',validationRegistration, (req, res) => {
    const error=validationResult(req)
    if(error.isEmpty()){
       return res.send(req.body);
    }
    return res.render("myform",{errors:error.array()})
});

app.listen(3000,()=>{
    console.log("Server running on port 3000")
})