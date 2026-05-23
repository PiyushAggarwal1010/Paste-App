import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
  pastes:localStorage.getItem('pastes') ? JSON.parse(localStorage.getItem('pastes')):[]
}

export const PasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPaste: (state,action) => {
      const paste =action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success('Paste successfully created')
    },
    updateToPaste: (state,action) => {
      const updatedPaste = action.payload;

      const index = state.pastes.findIndex((item) => item._id === updatedPaste._id);

      if (index !== -1) {
        state.pastes[index] = updatedPaste;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success('Paste updated');
      }
    },
    resetAllPastes: (state, action) => {
      state.pastes=[];
      localStorage.removeItem("pastes")
      toast.success('All pastes cleared');
    },
    removeFromPastes: (state,action) => {
        const pasteId = action.payload;

        state.pastes = state.pastes.filter(p => p._id !== pasteId);

        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success('Paste deleted');
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPaste, updateToPaste, resetAllPastes, removeFromPastes} = PasteSlice.actions

export default PasteSlice.reducer