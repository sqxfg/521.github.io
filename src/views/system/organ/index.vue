<template>
	<div  class="institutions">
	<component :is="index"></component>
	</div>
</template>
<script setup>
import { ref, reactive, onMounted, toRefs, watch } from 'vue'
import ordInstitutionsIndex from './ordInstitutionsIndex.vue';
import psyInstitutionsIndex from './psyInstitutionsIndex.vue';
import useUserStore from '@/store/modules/user'
import {getStorage} from '@/utils/auth'
const index = ref('')
const useUserStores=useUserStore()
const {proxy } = getCurrentInstance()
onMounted(() => {
	let id =proxy.$route.query.orgId
	let orgNature=useUserStores.organInfo.orgNature?useUserStores.organInfo.orgNature:getStorage("orgNature")
	console.log(orgNature)
	if(id){
		index.value = psyInstitutionsIndex
	}else if(orgNature==5){
		index.value =   psyInstitutionsIndex
	}else{  
		index.value = ordInstitutionsIndex
	}
})
</script>
<style  scoped>
.institutions{
	width: 100%;
}
</style>