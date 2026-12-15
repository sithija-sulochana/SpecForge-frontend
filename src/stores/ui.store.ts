import {create} from 'zustand';

interface UIState{
    sideBarOpen: boolean;
    activeTab : String;
    toggleSideBar: () => void;
    setActiveTab: (tab: String) => void;
}
export const useUiStore = create<UIState>((set) => ({

    sidebarOpen: true,

    activeTab: "overview",

    toggleSidebar: () => set(state => ({
        sidebarOpen: !state.sidebarOpen
    })),

    setActiveTab: (tab) => set({
        activeTab: tab
    })

}));