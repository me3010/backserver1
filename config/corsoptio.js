const allowedorigins= require("./allowedorigins")
const options={
    origin:(origin,callback)=>{
        if(allowedorigins.indexOf(origin)!==-1||!origin)// !origin  عشان انا قمرحله تستس على بوستمان عير كذاقى بروذكشن بشيلها
            callback(null,true)
        else
            callback(new Error("not allowed by CORS"))
    },
  credentials:true,//اى بينات ببعتها مع ريكوست يبذا يستقبلها منى عير كذا مش يستقبل من اى كويز ي ببعتها مع ريكوست
   optionsSuccessStatus:200

}
module.exports=options
// إذًا credentials لا تسمح بأي بيانات، وإنما تسمح فقط ببيانات الاعتماد (Credentials) مثل:

// ✅ Cookies
// ✅ Authorization Header
// ✅ Client Certificates (نادر الاستخدام)
// لأن وجود !origin ليس مرتبطًا بالـ Production أو Development، وإنما هو قرار أمني:

// إذا أردت السماح للطلبات التي لا تحتوي على Origin (مثل Postman وبعض التطبيقات) ➜ اتركها.
// إذا أردت منع أي طلب لا يحتوي على Origin ➜ احذفها.

// إذًا ليس هناك قاعدة تقول: "في الـ Production لازم أشيلها". يعتمد على احتياجات مشروعك.