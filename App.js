import React, { useState, createContext, useContext } from "react";
import {
View,
Text,
TextInput,
StyleSheet,
TouchableOpacity,
Image,
ScrollView
} from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Ionicons, FontAwesome } from "@expo/vector-icons";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const AppContext = createContext();

const useApp = () => useContext(AppContext);

//////////////// SIGN IN //////////////////

function SignInScreen({ navigation }) {

const { setIsLoggedIn } = useApp();

return (

<View style={styles.loginContainer}>

<Text style={styles.signTitle}>Sign In</Text>

<Text style={styles.label}>Email ID</Text>

<TextInput

placeholder="Enter your email here!"

style={styles.input}

/>

<Text style={styles.label}>Password</Text>

<TextInput

placeholder="Enter your password here!"

secureTextEntry

style={styles.input}

/>

<Text style={styles.forgot}>Forgot password?</Text>

<TouchableOpacity

style={styles.signBtn}

onPress={() => setIsLoggedIn(true)}

>

<Text style={styles.signText}>Sign In</Text>

</TouchableOpacity>

<Text style={styles.or}>Or sign in with</Text>

<View style={styles.socialRow}>

<View style={styles.googleBtn}>

<FontAwesome name="google" size={20} color="#DB4437" />

<Text style={styles.socialText}>Google</Text>

</View>

<View style={styles.fbBtn}>

<FontAwesome name="facebook" size={20} color="white" />

<Text style={[styles.socialText,{color:"white"}]}>Facebook</Text>

</View>

</View>

<Text style={styles.signupText}>

Not yet a member?

<Text

style={styles.signupLink}

onPress={()=>navigation.navigate("SignUp")}

> Sign Up</Text>

</Text>

</View>

);

}

//////////////// SIGN UP //////////////////

function SignUpScreen() {

const { setIsLoggedIn } = useApp();

return (

<View style={styles.loginContainer}>

<Text style={styles.signTitle}>Sign Up</Text>

<TextInput placeholder="Email" style={styles.input} />

<TextInput placeholder="Password" style={styles.input} />

<TouchableOpacity

style={styles.signBtn}

onPress={()=>setIsLoggedIn(true)}

>

<Text style={styles.signText}>Register</Text>

</TouchableOpacity>

</View>

);

}

//////////////// HOME //////////////////

function HomeScreen(){

return(

<ScrollView style={{flex:1,backgroundColor:"#f6f6f6"}}>

<View style={styles.homeHeader}>

<Text style={styles.pageTitle}>Explorer</Text>

</View>

<View style={styles.searchBox}>

<Ionicons name="location-outline" size={20} color="#999"/>

<Text style={{marginLeft:8,color:"#999"}}>

Search for meals or area

</Text>

<Ionicons

name="search"

size={20}

color="#999"

style={{marginLeft:"auto"}}

/>

</View>

<View style={styles.sectionHeader}>

<Text style={styles.sectionTitle}>Top Categories</Text>

<Text style={{color:"#ff9f1c"}}>Filter</Text>

</View>

<View style={styles.categoryRow}>

<Category

img="https://images.unsplash.com/photo-1594007654729-407eedc4be65"

title="Pizza"

/>

<Category

img="https://images.unsplash.com/photo-1550547660-d9450f859349"

title="Burgers"

/>

<Category

img="https://images.unsplash.com/photo-1551183053-bf91a1d81141"

title="Steak"

/>

</View>

<Text style={styles.sectionTitle}>Popular Items</Text>

<FoodCard

img="https://images.unsplash.com/photo-1504674900247-0877df9cc836"

title="Food 1"

price="$1"

/>

<FoodCard

img="https://images.unsplash.com/photo-1498837167922-ddd27525d352"

title="Food 2"

price="$3"

/>

</ScrollView>

);

}

function Category({img,title}){

return(

<View style={styles.category}>

<Image source={{uri:img}} style={styles.categoryImg}/>

<Text>{title}</Text>

</View>

);

}

function FoodCard({img,title,price}){

return(

<View style={styles.foodCard}>

<Image source={{uri:img}} style={styles.foodImg}/>

<View style={{padding:10}}>

<Text>{title}</Text>

<Text style={{color:"#888"}}>{price}</Text>

</View>

</View>

);

}

//////////////// PROFILE //////////////////

function ProfileScreen(){

const { setIsLoggedIn } = useApp();

return(

<View style={{flex:1,backgroundColor:"#f6f6f6"}}>

<View style={styles.profileTop}/>

<View style={styles.profileBox}>

<Text style={styles.name}>Hung Nguyen</Text>

<Text style={styles.job}>Mobile developer</Text>

<Text style={styles.desc}>

I have above 5 years of experience in native

mobile apps development, now I am learning

React Native

</Text>

<TouchableOpacity

style={styles.signBtn}

onPress={()=>setIsLoggedIn(false)}

>

<Text style={styles.signText}>Sign Out</Text>

</TouchableOpacity>

</View>

</View>

);

}

//////////////// NAVIGATION //////////////////

function AuthStack(){

return(

<Stack.Navigator>

<Stack.Screen name="SignIn" component={SignInScreen}/>

<Stack.Screen name="SignUp" component={SignUpScreen}/>

</Stack.Navigator>

);

}

function MainTabs(){

return(

<Tab.Navigator

screenOptions={({route})=>({

tabBarIcon:({color,size})=>{

let icon;

if(route.name==="Explorer") icon="home";

else icon="person";

return <Ionicons name={icon} size={size} color={color}/>

}

})}

>

<Tab.Screen name="Explorer" component={HomeScreen}/>

<Tab.Screen name="Account" component={ProfileScreen}/>

</Tab.Navigator>

);

}

//////////////// APP //////////////////

export default function App(){

const [isLoggedIn,setIsLoggedIn] = useState(false);

return(

<AppContext.Provider value={{isLoggedIn,setIsLoggedIn}}>

<NavigationContainer>

{isLoggedIn ? <MainTabs/> : <AuthStack/>}

</NavigationContainer>

</AppContext.Provider>

);

}

//////////////// STYLE //////////////////

const styles = StyleSheet.create({

loginContainer:{
flex:1,
justifyContent:"center",
padding:25
},

signTitle:{
fontSize:28,
textAlign:"center",
marginBottom:30
},

label:{
marginTop:10
},

input:{
borderWidth:1,
borderColor:"#ddd",
padding:12,
borderRadius:5,
marginTop:5
},

forgot:{
color:"#ff9f1c",
textAlign:"right",
marginTop:5
},

signBtn:{
backgroundColor:"#ff9f1c",
padding:14,
alignItems:"center",
borderRadius:5,
marginTop:15
},

signText:{
color:"white",
fontWeight:"bold"
},

or:{
textAlign:"center",
marginTop:20
},

socialRow:{
flexDirection:"row",
marginTop:10
},

googleBtn:{
flex:1,
borderWidth:1,
borderColor:"#ddd",
padding:12,
flexDirection:"row",
justifyContent:"center",
alignItems:"center"
},

fbBtn:{
flex:1,
backgroundColor:"#3b5998",
padding:12,
flexDirection:"row",
justifyContent:"center",
alignItems:"center"
},

socialText:{
marginLeft:8
},

signupText:{
textAlign:"center",
marginTop:20
},

signupLink:{
color:"#ff9f1c"
},

homeHeader:{
padding:15
},

pageTitle:{
fontSize:22,
fontWeight:"bold"
},

searchBox:{
flexDirection:"row",
alignItems:"center",
backgroundColor:"#eee",
margin:15,
padding:12,
borderRadius:10
},

sectionHeader:{
flexDirection:"row",
justifyContent:"space-between",
paddingHorizontal:15,
marginTop:10
},

sectionTitle:{
fontSize:18,
fontWeight:"bold",
paddingHorizontal:15,
marginTop:10
},

categoryRow:{
flexDirection:"row",
justifyContent:"space-around",
marginTop:10
},

category:{
alignItems:"center"
},

categoryImg:{
width:90,
height:60,
borderRadius:10,
marginBottom:5
},

foodCard:{
backgroundColor:"white",
margin:15,
borderRadius:10,
overflow:"hidden",
elevation:3
},

foodImg:{
height:140,
width:"100%"
},

profileTop:{
height:150,
backgroundColor:"#20b4d6"
},

profileBox:{
alignItems:"center",
marginTop:40,
padding:20
},

name:{
fontSize:22
},

job:{
color:"#20b4d6",
marginTop:5
},

desc:{
textAlign:"center",
marginTop:10
}

});