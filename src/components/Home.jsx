import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { addToPaste, updateToPaste } from '../redux/PasteSlice';

const Home = () => {

    const [title, setTitle] = useState('');
    const [value, setValue] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const pasteId = searchParams.get('pasteId')
    const dispatch=useDispatch();
    const allPastes = useSelector((state) => state.paste.pastes)

    function createPaste(){
        const paste={
            title:title,
            value:value,
            _id: pasteId || Date.now().toString(36),
            createdAt:new Date().toISOString(),
        }
        if(pasteId){
            dispatch(updateToPaste(paste))
        }
        else{
            dispatch(addToPaste(paste))
        }

        setTitle('');
        setValue('');
        setSearchParams({});
    }

    useEffect(() => {
      if(pasteId){
        const paste=allPastes.find((p)=> p._id=== pasteId)
        setTitle(paste.title);
        setValue(paste.value);
      }
    }, [pasteId])
    
    return (
        <div className='flex justify-center'>
            
            <div className='w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6 flex flex-col gap-5'>

                <div className='flex flex-col sm:flex-row gap-4 items-center'>
                    
                    <input 
                        className='w-full p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 transition'
                        type="text"
                        placeholder='Enter title here'
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <button 
                        onClick={createPaste} 
                        className='px-5 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition font-medium shadow'
                    >
                        {pasteId ? 'Update Paste' : 'Create Paste'} 
                    </button>
                </div>

                <textarea 
                    className='w-full p-4 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 transition resize-none'
                    placeholder='Enter content'
                    value={value}
                    onChange={(e)=>{setValue(e.target.value)}}
                    rows={15}
                />

            </div>

        </div>
    )
}

export default Home