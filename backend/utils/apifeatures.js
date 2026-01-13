class Apifeatures{
    constructor(query,querystr){
        this.query=query
        this.querystr=querystr
    }

    //i means case insensitive
    search(){
        const keyword=this.querystr.keyword ? {
            name:{
                $regex:this.querystr.keyword,
                $options:'i'
            }
        }:{}

        this.query=this.query.find({...keyword})
        return this
    }


    filter(){
        const querycopy={...this.querystr}
        //remove fields from query
        const removefields=['keyword','limit','page']
        removefields.forEach(el=> delete querycopy[el])

        //advance filter
        let querystr=JSON.stringify(querycopy)
        querystr=querystr.replace(/\b(gt|gte|lt|lte)\b/g,match =>`$${match}`)

        this.query=this.query.find(JSON.parse(querystr))
        return this 
    }

    pagination(resperpage){
        const currentpage=Number(this.querystr.page)|| 1
        const skip=resperpage*(currentpage -1)

        this.query=this.query.limit(resperpage).skip(skip)
        return this 
    }

    
}
module.exports=Apifeatures