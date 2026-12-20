import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Optional signing key, kept out of git (see README). Without it, debug uses the Android debug key and release is unsigned.
val signingFile = rootProject.file(".signing/keystore.properties")
val signingProps: Properties? = if (signingFile.exists()) Properties().apply { signingFile.inputStream().use { load(it) } } else null

android {
    namespace = "com.the151universe.cube"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.the151universe.cube"
        minSdk = 26
        targetSdk = 36
        versionCode = 2
        versionName = "0.1.1"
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
