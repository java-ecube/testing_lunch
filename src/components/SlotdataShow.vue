<template>
  <v-card
    class="mx-auto"
    max-width="400"
  >
    <v-img
      class="align-end text-white"
      height="200"
      src="https://cdn.vuetifyjs.com/images/cards/docks.jpg"
      cover
    >
      <v-card-title>Top 10 Australian beaches</v-card-title>
    </v-img>

    <v-card-subtitle class="pt-4">
      <slot name="name"></slot>
    </v-card-subtitle>

    <v-card-text>
      <div>{{item.qty}} Count</div>

     
    </v-card-text>

    <v-card-actions>
      <v-btn color="orange" text="Share"></v-btn>

       <slot name="order"> </slot>   

      <span @click="incQty()"><slot name="inc"></slot>

      </span>
    </v-card-actions>
  </v-card>
</template>




<script>
export default {
  name: 'HelloWorld',
  props:{
    item:{
        type:Object
    }
  },
  

  data: () => ({
  }),
  methods:{
    incQty(){
        this.$emit("event-inc-qty",this.item)

    }
  }
}
</script>
