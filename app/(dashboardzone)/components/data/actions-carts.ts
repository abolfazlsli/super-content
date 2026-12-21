import { Book, BookAIcon, FormInput, HeadphonesIcon, Mail, Shapes, Wallet } from "lucide-react";

export const ActionsCarts = [

    {
        label : "لیست محتوا ها" ,
        icon : Book , 
        link : "/dashboard/accept-contents"
    },
    {
        label : "ایجاد فیلد" ,
        icon : FormInput , 
        link : "/dashboard/create-filds"
    } ,
    {
        label : "ایجاد نوع محتوا" ,
        icon : BookAIcon , 
        link : "/dashboard/create-instance"
    } ,
    {
        label : "نامه نگار" ,
        icon : Mail , 
        link : null
    } ,
    {
        label : "پشتیبانی" ,
        icon : HeadphonesIcon , 
        link : null
    } ,
    {
        label : "مالی" ,
        icon : Wallet , 
        link : null
    } ,
    {
        label : "تگ و دسته بندی" ,
        icon : Shapes , 
        link : null
    } ,
]
