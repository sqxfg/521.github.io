import Cookies from 'js-cookie'
import {setMenuRoute,setMenuStatus} from "@/utils/auth.js"
import {getRoutersParam } from '@/api/menu'
const useAppStore = defineStore(
  'app',
  {
    state: () => ({
      sidebar: {
        opened: false,//Cookies.get('sidebarStatus') ? !!+Cookies.get('sidebarStatus') : true,
        withoutAnimation: false,
        hide: false,
		MenuRoute: [],//JSON.parse(localStorage.getItem("menuRoute"))?JSON.parse(localStorage.getItem("menuRoute")):[],//内嵌导航的数据JSON.parse(localStorage.getItem("menuRoute"))?JSON.parse(localStorage.getItem("menuRoute")):
		MenuStatus:false,//JSON.parse(localStorage.getItem("menuRoute")).children?true: false//内嵌导航的显示状态JSON.parse(localStorage.getItem("menuRoute")).children?true:
		pageSidebarRouters: []
	},
      device: 'desktop',
      size: Cookies.get('size') || 'default'
    }),
    actions: {
		sendRoute({ MenuRoute }){
			
			if(MenuRoute&&MenuRoute.length>1){
				this.sidebar.MenuStatus=true;
				//localStorage.setItem('MenuStatus', true)
				setMenuStatus('MenuStatus', true)
				//localStorage.setItem('menuRoute', JSON.stringify(MenuRoute))
				setMenuRoute('menuRoute',MenuRoute)
				this.sidebar.MenuRoute=MenuRoute
			}else{
				//localStorage.setItem('MenuStatus', false)
				setMenuStatus('MenuStatus', false)
				this.sidebar.MenuStatus=false;
				//localStorage.setItem('menuRoute', JSON.stringify([]))
				setMenuRoute('menuRoute',[])
				this.sidebar.MenuRoute=[]
			}
			
		},
		getRouteData(data){
			return new Promise(resolve => {
			if(data.menuId){
				getRoutersParam(data).then(res=>{
					console.log(res,"1212",data)
					debugger
					this.sidebar.MenuStatus=true;
					this.sidebar.MenuRoute=res.data
					setMenuStatus('MenuStatus', true)
					setMenuRoute('menuRoute',res.data)
				})
			}else{
				setMenuStatus('MenuStatus', false)
				setMenuRoute('menuRoute',[])
				this.sidebar.MenuRoute=[]
			}
			})
		},
      toggleSideBar(withoutAnimation) {
		  if(this.sidebar.MenuRoute){
		  	this.sidebar.MenuStatus=true;
		  }
		  
        if (this.sidebar.hide) {
          return false;
        }
		
        this.sidebar.opened = !this.sidebar.opened
        this.sidebar.withoutAnimation = withoutAnimation
        if (this.sidebar.opened) {
          Cookies.set('sidebarStatus', 1)
        } else {
          Cookies.set('sidebarStatus', 0)
        }
      },
      closeSideBar({ withoutAnimation }) {
        Cookies.set('sidebarStatus', 0)
        this.sidebar.opened = false
        this.sidebar.withoutAnimation = withoutAnimation
      },
      toggleDevice(device) {
        this.device = device
      },
      setSize(size) {
        this.size = size;
        Cookies.set('size', size)
      },
      toggleSideBarHide(status) {
        this.sidebar.hide = status
      }
    }
  })

export default useAppStore
