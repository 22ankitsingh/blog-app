import {useContext} from 'react'
import {useForm} from 'react-hook-form'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'; 
import { UserAuthorContextObj } from '../../contexts/userAuthorContext';

function PostArticle() {

  const {register, handleSubmit, formState:{errors}}= useForm();
  const {currentUser}= useContext(UserAuthorContextObj);
  const navigate= useNavigate();

  async function PostArticle(articleObj){
    console.log(articleObj);
    const authorData={
      nameOfAuthor:currentUser.firstName,
      email:currentUser.email,
      profileImageUrl:currentUser.profileImageUrl
    }
    articleObj.authorData= authorData;
    articleObj.articleId= Date.now();
    let currentDate= new Date();
    articleObj.dateOfCreation= currentDate.getDate()+"-"
                              +currentDate.getFullYear()+" "
                              + currentDate.toLocaleTimeString("en-US", {hour12:true})
    articleObj.dateOfModification= currentDate.getDate()+"-"
                              +currentDate.getFullYear()+" "
                              + currentDate.toLocaleTimeString("en-US", {hour12:true}) 

    articleObj.comments=[];
    articleObj.isArticleActive= true;

    let res= await axios.post('http://localhost:3000/author-api/article', articleObj);
    if(res.status===201){
      navigate(`/author-profile/${currentUser.email}/articles`)
    }
    else{
      //error
    }

  }

  return (
    <div className='container'>
      <div className="row justify-content-center mt-5">
        <div className="col-lg-8 col-md-8 col-sm-10">
          <div className="card shadow">
            <div className="card-title text-center bodder-bottom">
              <h2 className='p-3'>Write an Article</h2>
            </div>
            <div className="card-body bg-light">
              <form onSubmit={handleSubmit(PostArticle)}>

                <div className='mb-4'>
                  <label  htmlFor='title' className='form-label'> Title </label>
                  <input {...register("title")} type='text' className='form-control' id='title' />
                </div>

                <div className="mb-4">
                  <label htmlFor="category" className="form-label">Select a category</label>
                  <select {...register("category")} id="category" className='form-select' defaultValue="">
                    <option value="" disabled >--categories-- </option>
                    <option value="programming"> Programming </option>
                    <option value="AI&ML">AI&ML</option>
                    <option value="database">Database</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label htmlFor="content" className="form-label">Content</label>
                  <textarea {...register("content")} id="content" className="form-control" rows='10'></textarea>
                </div>

                <div className="text-end">
                  <button className="btn btn-success">Post</button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostArticle