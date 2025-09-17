import { createStore } from 'vuex'

export default createStore({
  state: {
    ordered:[]
  },
  getters: {
    GET_ORDER(state){     
      return state.ordered
    }
  },
  mutations: {
    ADD_TO_ORDER(state,item){
      state.ordered.push(item)     
    }
  },
  actions: {
    ACT_ADD_ORDER({commit},item){
      commit('ADD_TO_ORDER',item)
    }
  },
  modules: {
  }
})
