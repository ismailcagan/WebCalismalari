import { useState, useEffect } from 'react'
import axios from "axios"

const BASE_URL = "http://localhost:3000"

function App() {

  const getAllCourses = async () => {
    const response = await axios.get(BASE_URL + "/courses")
    console.log(response.data)
  }

  const getCourse = async (courseId) => {
    const response = await axios.get(`${BASE_URL}/courses/${courseId}`)
    console.log(response.data)
  }


  const createCourse = async (newCourse) => {
    const createCourse = await axios.post(`${BASE_URL}/courses/`, newCourse)
    console.log(createCourse.data)
  }

  const updateCourse = async (courseId, updateCourse) => {
    await axios.put(`${BASE_URL}/courses/${courseId}`, updateCourse)
  }

  const deleteCourse = async (courseId) => {
    const deleteCourse = await axios.delete(`${BASE_URL}/courses/${courseId}`)
  }

  useEffect(() => {
    //getAllCourses()
    //getCourse(1)

    const newCourse = {

      title: "Node.js Eğitimi GÜncellenmiş",
      description: "Nodejs Eğitimim GÜncellenmiş",
      price: 400,
      link: "https://www.youtube.com"
    };
    //createCourse(newUser);

    //updateCourse("4", newCourse)
    deleteCourse("4")
  }, [])

  return (
    <div>

    </div>
  )
}

export default App
