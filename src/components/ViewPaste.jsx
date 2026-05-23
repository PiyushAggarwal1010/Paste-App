import React from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

const ViewPaste = () => {
  const { pasteId } = useParams();

  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p._id === pasteId);
  function handleCopy(value) {
        navigator.clipboard.writeText(value)
        toast.success("Copied to clipboard")
    }

  return (
    <div className="flex justify-center px-4 py-6">

      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6 flex flex-col gap-5">

        <p className="text-3xl font-bold text-gray-800 border-b pb-3">
          {paste?.title}
        </p>
        
        <div className="relative w-full max-w-4xl">

        <textarea
            className="w-full p-4 pr-16 border border-gray-300 rounded-xl text-gray-700 bg-gray-50 resize-none outline-none"
            value={paste?.value}
            disabled
            rows={13}
        />

        <button
            onClick={() => handleCopy(paste.value)}
            className="absolute top-3 right-3 px-3 py-1 text-sm bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100 transition"
        >
            Copy
        </button>

    </div>

      </div>

    </div>
  )
}

export default ViewPaste