export const getCatagory = async () =>{
    const res = await fetch("https://openapi.programming-hero.com/api/news/categories")
    const catagory = await res.json()
    const catagoryData = catagory.data.news_category
    return catagoryData
}

export const getNewsById = async (id) =>{
    const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${id}`);
    const data = await res.json()
    return data.data
} 

export const getDetailsById = async(id) =>{
    const res = await fetch(`https://openapi.programming-hero.com/api/news/${id}`);
    const data = await res.json()
    return data.data
}