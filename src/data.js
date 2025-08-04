export const API_KEY = 'AIzaSyBjpCXG7c4FVVmJvUnnVFgJoeK_FNY8yvo'

export const view_converter = (value)=>{
    if(value >= 1000000){
        return Math.floor(value/1000000) + "M"
    }else if(value >= 1000){
        return Math.floor(value/1000) + "K"
    } else{
        return value
    }
}

// console.log(view_converter(2000000));
// console.log(view_converter(20000));
// console.log(view_converter(200));

