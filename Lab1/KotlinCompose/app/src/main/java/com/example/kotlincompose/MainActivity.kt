
package com.example.kotlincompose

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.kotlincompose.ui.theme.KotlinComposeTheme

//Starts the application
class MainActivity : ComponentActivity() { //main
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            KotlinComposeTheme { //application theme
                Lab1Screen()
            }
        }
    }
}

//user interface
@OptIn(ExperimentalMaterial3Api::class) //nedded adding for topAppBar
@Composable //marks a function which will be given an interface
fun Lab1Screen() {

    var email by remember { mutableStateOf("") }

    Scaffold( //Scaffold gives structure for the "units" we want to add, like TopAppBar https://www.geeksforgeeks.org/kotlin/scaffold-in-android-using-jetpack-compose/
        modifier = Modifier.fillMaxSize(), //Utilize the whole area

        topBar = { //where
            TopAppBar( //Premade component
                title = { //What is inside the title
                    Text("Kotlin + COmpose lab1") //actual text
                }
            )
        }
    ) { innerPadding ->

        //Main layout
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),

            horizontalAlignment = Alignment.CenterHorizontally
        ) {

            //Image
            Image(
                painter = painterResource(R.drawable.lab1picture),
                contentDescription = "Lab icon",
                modifier = Modifier.size(150.dp)
            )

            Spacer(modifier = Modifier.height(32.dp)
            )

            Row( //Row 1
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceAround
            ) {
                Button(onClick = {}) {
                    Text("Button1")
                }

                Button(onClick = {}) {
                    Text("Button2")
                }
            }

            Spacer(modifier = Modifier.height(16.dp)
            )

            Row( //Row 2
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceAround
            ) {
                Button(onClick = {}) {
                    Text("Button3")
                }

                Button(onClick = {}) {
                    Text("Button4")
                }
            }
            Spacer(modifier = Modifier.height(32.dp)
            )

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(start = 20.dp, end = 60.dp), //higher .dp gives smaler box due to pressing from de side
                verticalAlignment = Alignment.CenterVertically,
            ) {
              Text(
                  text = "Email:",
                  modifier = Modifier.weight(1f)
              )
                TextField(value = email,
                    onValueChange = { email = it },
                    modifier = Modifier.weight(2f),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email),
                    singleLine = true
                )
            }
        }
    }
}

// Preview of the user interface
@Preview(showBackground = true)
@Composable
fun Lab1Preview() {
    KotlinComposeTheme {
        Lab1Screen()
    }
}
