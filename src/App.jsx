import { createContext, useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'
import { ProductListPage } from './pages/ProductPage';
import { usePorduct } from './ContextApi/productApi/ProductProvider';
import { Route, Routes } from 'react-router-dom';
import { ProductDetailsCard } from './components/ProductDetailsCard';
import { ProductForm } from './components/ProductForm';




function App() {

 
  



  return (
    <>
    <Routes>
      <Route path="/" element={<ProductListPage/>}/>
      <Route path='/product/:id' element={<ProductDetailsCard/>}></Route>
         <Route path='/add' element={<ProductForm/>}></Route>
    </Routes>

   
     
      


    </>
  )
}

export default App
