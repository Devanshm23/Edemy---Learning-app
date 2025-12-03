import Quill from 'quill'
import 'quill/dist/quill.snow.css'
import React, { useEffect, useRef, useState } from 'react'
import uniqid from 'uniqid'
import { assets } from '../../assets/assets'

const AddCourse = () => {

  const quillRef = useRef(null)
  const editorRef = useRef(null)

  const [courseTitle, setCourseTitle] = useState('')
  const [coursePrice, setCoursePrice] = useState(0)
  const [discount, setDiscount] = useState(0)
  const [image,setImage] = useState(null)
  const [chapters, setChapters] = useState([])
  const [showPopup, setShowPopup] = useState(false)
  const [currentChapterId, setCurrentChapterId] = useState(null)

  const [lectureDetails, setLectureDetails] = useState({
    lectureTitle : '',
    lectureDuration : '',
    lectureUrl : '',
    isPreviewFree : false
  })

  useEffect(() => {
    if(!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, { theme:'snow' })
    }
  },[])

  const handleChapter = (action,chapterId) => {
    if(action==='add') {
      const title = prompt('Enter Chapter Name : ')
      if(title) {
        const newChapter = {
          chapterId : uniqid(),
          chapterTitle : title,
          chapterContent : [],
          collapsed : false,
          chapterOrder : chapters.length > 0 ? chapters.slice(-1)[0].chapterOrder + 1 : 1, 
        };
        setChapters([...chapters, newChapter])
      }
    }
    else if(action==='remove') {
      setChapters(chapters.filter(ch => ch.chapterId !== chapterId))
    }
    else if(action==='toggle') {
      setChapters(chapters.map(ch => 
        ch.chapterId === chapterId ? {...ch, collapsed: !ch.collapsed} : ch
      ))
    }
  }

  const handleLecture = (action, chapterId, lectureIndex) => {
    if(action==='add') {
      setCurrentChapterId(chapterId)
      setShowPopup(true)
    }
    else if(action==='remove') {
      setChapters(chapters.map(ch => {
        if(ch.chapterId === chapterId) {
          const updated = [...ch.chapterContent]
          updated.splice(lectureIndex, 1)
          return {...ch, chapterContent: updated}
        }
        return ch
      }))
    }
  }

  const addLectureToChapter = () => {
    setChapters(chapters.map(ch => {
      if(ch.chapterId === currentChapterId) {
        return {
          ...ch,
          chapterContent: [...ch.chapterContent, lectureDetails]
        }
      }
      return ch
    }))

    setShowPopup(false)
    setLectureDetails({
      lectureTitle : '',
      lectureDuration : '',
      lectureUrl : '',
      isPreviewFree : false
    })
  }

  return (
    <div className='h-screen overflow-scroll flex flex-col items-start md:p-8'>
      <form className='flex flex-col gap-4 max-w-xl w-full text-gray-600'>
        
        <div className='flex flex-col gap-1'>
          <p>Course Title</p>
          <input 
            className='outline-none py-2 px-3 rounded border'
            value={courseTitle} 
            onChange={e => setCourseTitle(e.target.value)}
            placeholder='Enter Course title' 
          />
        </div>

        <div className='flex flex-col gap-1'>
          <p>Course Description</p>
          <div ref={editorRef} className='bg-white'></div>
        </div>

        <div className='flex items-center justify-between flex-wrap'>
          <div className='flex flex-col'>
            <p>Course Price</p>
            <input 
              type='number'
              className='outline-none py-2 px-3 rounded border'
              value={coursePrice}
              onChange={e => setCoursePrice(e.target.value)}
            />
          </div>

          <div className='flex items-center gap-3'>
            <p>Course Thumbnail</p>
            <label htmlFor="thumbnailImage" className='flex items-center gap-3 cursor-pointer'>
              <img className='p-3 bg-blue-500 rounded' src={assets.file_upload_icon} />
              <input 
                hidden 
                id='thumbnailImage' 
                type="file" 
                accept='image/*'
                onChange={e => setImage(e.target.files[0])}
              />
              {image && (
                <img className='max-h-10' src={URL.createObjectURL(image)} />
              )}
            </label>
          </div>
        </div>

        <div className='flex flex-col gap-1'>
          <p>Discount %</p>
          <input 
            type='number'
            className='outline-none py-2 px-3 rounded border w-28'
            min={0}
            max={100}
            value={discount}
            onChange={e => setDiscount(e.target.value)} 
          />
        </div>

        {/* ----------------- CHAPTERS ------------------ */}
        <div>
          {chapters.map((chapter, index) => (
            <div key={chapter.chapterId} className='bg-white border rounded mb-4'>
              
              <div className='flex justify-between items-center p-4'>
                <div className='flex items-center'>
                  <img 
                    src={assets.dropdown_icon} 
                    width={14}
                    onClick={() => handleChapter('toggle', chapter.chapterId)}
                    className={`mr-2 cursor-pointer transition-all ${chapter.collapsed && "rotate-90"}`}
                  />
                  <span className='font-semibold'>
                    {index + 1}. {chapter.chapterTitle}
                  </span>
                </div>

                <span className='text-gray-500'>{chapter.chapterContent.length} Lectures</span>

                <img 
                  src={assets.cross_icon} 
                  className='cursor-pointer'
                  onClick={() => handleChapter('remove', chapter.chapterId)} 
                />
              </div>

              {!chapter.collapsed && (
                <div className='p-4'>
                  
                  {chapter.chapterContent.map((lec, lecIndex) => (
                    <div key={lecIndex} className='flex justify-between mb-2'>
                      <span>
                        {lecIndex+1}. {lec.lectureTitle} — {lec.lectureDuration} mins — 
                        <a className='text-blue-500' target='_blank' href={lec.lectureUrl}>
                          Link
                        </a> — 
                        {lec.isPreviewFree ? "Free Preview" : "Paid"}
                      </span>

                      <img 
                        src={assets.cross_icon} 
                        className='cursor-pointer'
                        onClick={() => handleLecture('remove', chapter.chapterId, lecIndex)} 
                      />
                    </div>
                  ))}

                  <div 
                    className='inline-flex bg-gray-100 p-2 rounded cursor-pointer mt-2'
                    onClick={() => handleLecture('add', chapter.chapterId)}
                  >
                    + Add Lecture
                  </div>
                </div>
              )}

            </div>
          ))}

          <div 
            onClick={() => handleChapter('add')} 
            className='bg-blue-100 p-2 text-center rounded cursor-pointer'
          >
            + Add Chapter
          </div>
        </div>

        <button className='bg-black text-white w-max py-2 px-8 rounded mt-4'>
          ADD
        </button>
      </form>

      {/* ----------------- POPUP ------------------ */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-transparent pointer-events-none">
          <div 
            className="bg-white p-6 rounded w-full max-w-sm relative shadow-lg border pointer-events-auto"
            >
            
            <h2 className='text-lg font-semibold mb-4'>Add Lecture</h2>

            <div className='mb-2'>
              <p>Lecture Title</p>
              <input 
                className='border rounded px-2 py-1 w-full'
                value={lectureDetails.lectureTitle}
                onChange={(e) => setLectureDetails({...lectureDetails, lectureTitle:e.target.value})}
              />
            </div>

            <div className='mb-2'>
              <p>Duration (minutes)</p>
              <input 
                className='border rounded px-2 py-1 w-full'
                value={lectureDetails.lectureDuration}
                onChange={(e) => setLectureDetails({...lectureDetails, lectureDuration:e.target.value})}
              />
            </div>

            <div className='mb-2'>
              <p>Lecture URL</p>
              <input 
                className='border rounded px-2 py-1 w-full'
                value={lectureDetails.lectureUrl}
                onChange={(e) => setLectureDetails({...lectureDetails, lectureUrl:e.target.value})}
              />
            </div>

            <div className='mb-3 flex gap-2 items-center'>
              <input 
                type='checkbox'
                checked={lectureDetails.isPreviewFree}
                onChange={(e) => setLectureDetails({...lectureDetails, isPreviewFree:e.target.checked})}
              />
              <p>Is Preview Free?</p>
            </div>

            <button 
              onClick={addLectureToChapter}
              className='bg-blue-500 text-white w-full py-2 rounded'
            >
              Add Lecture
            </button>

            <img 
              src={assets.cross_icon}
              onClick={() => setShowPopup(false)}
              className='absolute top-4 right-4 w-4 cursor-pointer'
            />
          </div>
        </div>
      )}

    </div>
  )
}

export default AddCourse
