import {useContext, useState} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {UserAuthorContextObj} from '../../contexts/userAuthorContext'
import { FaEdit } from 'react-icons/fa'
import { MdDelete, MdRestore } from 'react-icons/md'
import {useForm } from 'react-hook-form'
import axios from 'axios'
import {useAuth} from '@clerk/clerk-react'


function ArticleByID() {

  const {state}= useLocation();
  const {currentUser}= useContext(UserAuthorContextObj);
  const [editArticleStatus, setEditArticleStatus]= useState(false);
  const {register, handleSubmit}= useForm()
  const navigate= useNavigate()
  const {getToken}= useAuth()
  const [currentArticle,setCurrentArticle]=useState(state)
  const [commentStatus, setCommentStatus]= useState('')


  function enableEdit(){
    setEditArticleStatus(true);
  }

  async function onSave(modifiedArticle){
    
    const token= await getToken()
    const articleAfterChanges= {...state, ...modifiedArticle}
    const currentDate= new Date()
    articleAfterChanges.dateOfModification= currentDate.getDate() + "-" + currentDate.getMonth() + "-" + currentDate.getFullYear()
    
    let res= await axios.put(`http://localhost:3000/author-api/article/${articleAfterChanges.articleId}`,
      articleAfterChanges,
      {
        headers:{Authorization: `Bearer ${token}`}
      }
    )

    if(res.data.message==="Article modified"){
      setEditArticleStatus(false)
      navigate(`/author-profile/articles/${state.articleId}`, {state:res.data.payload})
    }

  }

  

  async function deleteArticle(){
    state.isArticleActive=false;
    let res= await axios.put(`http://localhost:3000/author-api/articles/${state.articleId}`, state)
    if(res.data.message==='article deleted or restored'){
      setCurrentArticle(res.data.payload)
    }
  }

  async function restoreArticle(){
    state.isArticleActive=true;
    let res= await axios.put(`http://localhost:3000/author-api/articles/${state.articleId}`, state)
    if(res.data.message=== 'article deleted or restored'){
      setCurrentArticle(res.data.payload)
    }
  }

  async function addComment(commentObj){
    commentObj.nameOfUser= currentUser.firstName;

    let res= await axios.put(`http://localhost:3000/user-api/comment/${currentArticle.articleId}`, commentObj)
    
    if(res.data.message==='Comment added'){
      setCommentStatus(res.data.message)
    }

  }




  return (
    <div className='container'>

      {
        editArticleStatus===false ? <>

          <div className="d-flex justify-content-between bg-warning p-3">
            <div className="mb-4 w-90 px-4 py-2 rounded-2 d-flex justify-content-between">
              <div>
                <p className="display-3 me-4">{state.title}</p>
                <span className="">
                  <small className="text-secondary me-4">
                    Created on: {state.dateOfCreation}
                  </small>
                  <small className="text-secondary me-4">
                    Modified on: {state.dateOfModification}
                  </small>
                </span>
              </div>

              <div className="text-center p-4 me-4">
                <img src={state.authorData.profileImageUrl} width='60px' className='rounded-circle' alt="" />
                <p>{state.authorData.nameOfAuthor}</p>
              </div>
            </div>

          
            {
              currentUser.role==='author'&&(
                <div className="d-flex align-items-start me-3">
                  <button className="btn btn-light" onClick={enableEdit}>
                    <FaEdit className='text-danger' />
                  </button>
                  {
                    state.isArticleActive===true?(
                      <button className="me-2 btn btn-light" onClick={deleteArticle}>
                        <MdDelete className='text-danger' />
                      </button>
                    ):(
                      <button className="me-2 btn btn-light" onClick={restoreArticle}>
                        <MdRestore className='text-info' />
                      </button>
                    )
                  }
                </div>
              )
            }
      
          </div>
          
          <p className="lead mt-3 article-content" style={{whiteSpace:'pre-line'}}>
            {state.content}
          </p>
          <div>
            <div className="comments my-4">
              {
                state.comments.length===0 ? <p className="display-3">No comments yet..</p> :
                
                state.comments.map((commentObj)=>
                  <div key={commentObj._id}>
                    <p>
                      {commentObj?.nameOfUser}
                    </p>
                    <p>
                      {commentObj?.comment}
                    </p>
                  </div>
                )

              }
            </div>
          </div>
             
          <h6>{commentStatus}</h6>
          {
            currentUser.role==='user' && 
            <form className='bg-secondary p-3' onSubmit={handleSubmit(addComment)}>
              <input {...register("comment")} type="text" className="form-control mb-4" />
              <button className="btn btn-success">Add a comment</button>
            </form>
          }    


        </>:

          <form onSubmit={handleSubmit(onSave)}>
            <div className="mb-4">
              <label htmlFor="title" className="form-label">Title</label>
              <input type="text" className="form-control" id='title' defaultValue={state.title} {...register("title")} />
            </div>
            <div className="mb-4">
              <label htmlFor="category" className="form-label">Select a category</label>
              <select {...register("category")} id="category" className="form-select" defaultValue={state.category}>
                <option value="programming">Programming</option>
                <option value="AI&ML">AI&ML</option>
                <option value="database">Database</option>
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="content" className="form-label">Content</label>
              <textarea {...register("content")} id="content" className="form-control" rows="10" defaultValue={state.content}></textarea>
            </div>
            <div className="text-end">
              <button className="btn btn-success">Save</button>
            </div>
          </form>

      }


      



    </div>
  )
}

export default ArticleByID