import MediaProgressbar from "@/components/media-progress-bar";
import { Card,CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useContext } from "react";
import {mediaUploadService} from "../../../services/index"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { InstructorContext } from "@/components/context/instructor-context";


const CourseSettings =() =>{
    const {
        courseLandingFormData,
        setCourseLandingFormData,
        mediaUploadProgress,
        setMediaUploadProgress,
        mediaUploadProgressPercentage,
        setMediaUploadProgressPercentage,
    } = useContext(InstructorContext);


const handImageUploadChange  = async (event)=>{
    const setlectedImage = event.traget.files[0];

    if (setlectedImage){
        const imageFormData = new FormData();
        imageFormData.append("file",setlectedImage);
        try{
            setMediaUploadProgress(true);
            const response = await mediaUploadService(
                imageFormData,
                setMediaUploadProgressPercentage
            );
            if(response.success){
                setCourseLandingFormData({
                    ...courseLandingFormData,
                    image:response.data.url,
                });
                setMediaUploadProgress(false);
           
             } }
            catch (e) {
        console.log(e);
      }
        }
    }
    return(
        <Card>
            <CardHeader>
                <CardTitle>Course Setting</CardTitle>
            </CardHeader>
            <div className="p-4">
                {mediaUploadProgress ? (
                    <MediaProgressbar isMediaUploading={mediaUploadProgress}
                        progress={mediaUploadProgressPercentage}
                    />
                ):null}
            </div>
            <CardContent>
                {courseLandingFormData?.image ? (
                    <img src={courseLandingFormData.image}/>
                ):(
                    <div className="flex flex+col gap-3">
                        <Label>Upload Course Image</Label>
                        <Input onChange={handImageUploadChange} type="file" accept="image/*"/>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
export default CourseSettings