import React from 'react'
import BookForm from '../Components/BookForm'

function AddBook() {
  return (
    <div>
        <h2>Add Book</h2>
        <BookForm isEdit={false}/>
    </div>
  )
}

export default AddBook