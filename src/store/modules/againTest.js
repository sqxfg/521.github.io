const useAgainTestStore = defineStore(
	'againTest', {
		state: () => ({
			againTestVal: {}
		}),
		actions: {
			setAgainTestVal( newObject) {
				this.againTestVal = newObject;
			}
		}
	})

export default useAgainTestStore