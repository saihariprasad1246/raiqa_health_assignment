// Save to localStorage
export const removeNumber = (value) => {
  try {
     const result = getFromLocalStorage("Numbers");
    if(result.status=="failed" || result.data==null){
        throw new Error("failed to remove data")
    }
    const numbers= result.data.filter((data)=>data!=value);
    
    localStorage.setItem("Numbers", JSON.stringify(numbers));
    return {
        status:"success",
        data:"Successfully removed data"
    }
  } catch (error) {
    console.error("Error saving to localStorage", error);
    return{
        status:"failed",
        data:"Failed to remove data"
    }
  }
};

// Get from localStorage
export const getFromLocalStorage = (key) => {
  try {
    const jsonValue = localStorage.getItem(key);
   
    const data= jsonValue != null ? JSON.parse(jsonValue) : null;
    return {
        status:"success",
        data:data
    }
  } catch (error) {
    console.error("Error reading from localStorage", error);
    return {
        status:"failed",
        data:null
    };
  }
};




export const addNumber = (value)=>{
    try{
        const result = getFromLocalStorage("Numbers");
        if(result.status=="success" && result.data == null){

            localStorage.setItem("Numbers",JSON.stringify([value]))
        }else if(result.status=="success" && result.data!=null){
           let numbers = result.data;
           
           numbers.push(value);
           localStorage.setItem("Numbers",JSON.stringify(numbers))
        }else{
            throw new Error("Failed to add Number")

        }
        return {
            status:"success",
            data:"Number Added Successfully"
        }
        

    }catch(err){

        console.error("Error adding Number",err)
        return {
            status:"failed",
            data:"Failed to add Number"
            }
    }
}