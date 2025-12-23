import { createBrowserRouter } from "react-router-dom";
import Hero from "../components/Hero";
import PdfUploader from "../components/PdfUploader";

export const router = createBrowserRouter([
    {
        path:'/',
        element:<Hero/>
    },
    {
        path:'/pdf-uploader',
        element:<PdfUploader/>
    }
])