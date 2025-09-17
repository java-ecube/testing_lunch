<template>
  <v-container>
    <v-row>
      <v-col cols="4" v-for="tt in types" :key="tt.text">
       <slotdata-show :item="tt"
       @event-inc-qty="IncQty">
        <template #name>
                <div style="color:red;">{{ tt.text }}</div>                
        </template>
        <template #inc>Quantity <v-btn>+</v-btn></template>

        <template #order>
          <v-btn :disabled="tt.like!=0" @click="handleOrder(tt)">Order</v-btn>
        </template>

       </slotdata-show>
       
      </v-col>
    </v-row>    
    <v-btn @click="showOrderItem()">show order item</v-btn>
  </v-container>
</template>

<script>
import SlotdataShow from './SlotdataShow.vue';


export default {
  name: 'HelloWorld',
  components:{
    SlotdataShow
  },

  data: () => ({
    types: [
      {
        text: 'vuetify-loader',
        href: 'https://github.com/vuetifyjs/vuetify-loader/tree/next',
        like:0,
        qty:0
      },
      {
        text: 'github',
        href: 'https://github.com/vuetifyjs/vuetify/tree/next',
        like:0,
        qty:0
      },
      {
        text: 'awesome-vuetify',
        href: 'https://github.com/vuetifyjs/awesome-vuetify',
        like:0,
        qty:0
      },
  
      {
        text: 'Chat',
        href: 'https://community.vuetifyjs.com',
        like:0,
        qty:0
      },
      {
        text: 'Made with Vuetify',
        href: 'https://madewithvuejs.com/vuetify',
        like:0,
        qty:0
      },
      {
        text: 'Twitter',
        href: 'https://twitter.com/vuetifyjs',
        like:0,
        qty:0
      },
      {
        text: 'Articles',
        href: 'https://medium.com/vuetify',
        like:0,
        qty:0
      },
   
      {
        text: 'Explore components',
        href: 'https://vuetifyjs.com',
        like:0,
        qty:0
      },
      {
        text: 'Roadmap',
        href: 'https://vuetifyjs.com/introduction/roadmap/',
        like:0,
        qty:0
      },
      {
        text: 'Frequently Asked Questions',
        href: 'https://vuetifyjs.com/getting-started/frequently-asked-questions',
        like:0,
        qty:0
      },
    ],
  }),
  methods:{
    IncQty(type){
      type.qty++;
    },
    handleOrder(item){
      this.$store.dispatch('ACT_ADD_ORDER', item)
    },
    showOrderItem(){
      this.$router.push("/ordered")
    }
  }
}
</script>
