import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Chiave di firma dedicata, facoltativa (fuori da git, mai rigenerata): con la chiave ogni APK nuovo si installa
// SOPRA il precedente e i progressi restano; persa la chiave = disinstallare = progressi persi.
// Senza `.signing/keystore.properties` il debug usa la chiave di debug di Android e il release esce non firmato.
val signingFile = rootProject.file(".signing/keystore.properties")
val signingProps: Properties? = if (signingFile.exists()) Properties().apply { signingFile.inputStream().use { load(it) } } else null

android {
    namespace = "com.the151universe.cube"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.the151universe.cube"
        minSdk = 26
        targetSdk = 36
        versionCode = 8
        versionName = "0.4.0"
    }

    signingConfigs {
        if (signingProps != null) create("cube") {
            storeFile = rootProject.file(".signing/" + signingProps.getProperty("storeFile"))
            storePassword = signingProps.getProperty("storePassword")
            keyAlias = signingProps.getProperty("keyAlias")
            keyPassword = signingProps.getProperty("keyPassword")
        }
    }

    buildTypes {
        debug { if (signingProps != null) signingConfig = signingConfigs.getByName("cube") }
        release {
            if (signingProps != null) signingConfig = signingConfigs.getByName("cube")
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    packaging { resources.excludes += listOf("META-INF/*.version", "kotlin/**", "DebugProbesKt.bin") }

    dependenciesInfo {
        includeInApk = false
        includeInBundle = false
    }
}

kotlin {
    compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) }
}

dependencies {
    implementation("androidx.webkit:webkit:1.12.1")
}
