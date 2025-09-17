<template>
    <v-container>
        <v-row>
            <v-col cols="12"
            v-for="tt in  GET_ORDER" :key="tt.text">
               {{ tt.text }}
        </v-col>
        </v-row>
    </v-container>
</template>
<script>
import { mapGetters } from 'vuex';



export default ({
      computed:{
        ...mapGetters(['GET_ORDER'])
    }
  
})
</script>
