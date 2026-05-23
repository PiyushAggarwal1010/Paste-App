import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromPastes } from '../redux/PasteSlice'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const Pastes = () => {

    const pastes = useSelector((state) => state.paste.pastes)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [search, setSearch] = useState('');

    function handleDelete(id) {
        dispatch(removeFromPastes(id))
    }

    function handleEdit(id) {
        navigate(`/?pasteId=${id}`)
    }

    function handleView(id) {
        navigate(`/pastes/${id}`)
    }

    function handleCopy(value) {
        navigator.clipboard.writeText(value)
        toast.success("Copied to clipboard")
    }

    return (
        <div className="px-4 py-6">

            <h1 className="text-3xl font-bold mb-6 text-center">
                All Pastes
            </h1>
            <input
                type="text"
                placeholder="Search pastes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full max-w-3xl mx-auto mb-6 p-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 block"
            />

            {
                pastes.length === 0 ? (
                    <p className="text-center text-gray-500 ">
                        No pastes available
                    </p>
                ) : (
                    <div className="flex flex-col gap-5 max-w-3xl mx-auto">
                        {
                            pastes
                                .filter((paste) =>
                                    paste.title.toLowerCase().includes(search.toLowerCase())
                                )
                                .map((paste) => (
                                    <div
                                        key={paste._id}
                                        className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition flex flex-col gap-3"
                                    >

                                        <h2 className="text-xl font-semibold text-gray-800">
                                            {paste.title}
                                        </h2>

                                        <p className="text-gray-600">
                                            {paste.value.slice(0, 100)}...
                                        </p>

                                        <div className="flex flex-wrap gap-3 mt-2">

                                            <button
                                                onClick={() => handleView(paste._id)}
                                                className="px-4 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition text-sm"
                                            >
                                                View
                                            </button>

                                            <button
                                                onClick={() => handleEdit(paste._id)}
                                                className="px-4 py-1.5 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition text-sm"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(paste._id)}
                                                className="px-4 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm"
                                            >
                                                Delete
                                            </button>

                                            <button
                                                onClick={() => handleCopy(paste.value)}
                                                className="px-4 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition text-sm"
                                            >
                                                Copy
                                            </button>

                                        </div>

                                        {/* Date */}
                                        <p className="text-xs text-gray-400 text-right">
                                            {new Date(paste.createdAt).toLocaleString()}
                                        </p>

                                    </div>
                                ))
                        }
                    </div>
                )
            }
        </div>
    )
}

export default Pastes