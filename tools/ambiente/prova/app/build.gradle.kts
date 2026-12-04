// SPDX-FileCopyrightText: 2026 Buritelo
// SPDX-License-Identifier: GPL-3.0-only
plugins {
    id("com.android.application")
}

android {
    namespace = "com.buritelo.prova"
    compileSdk = 36
    buildToolsVersion = "37.0.0"
    ndkVersion = "30.0.16248370"

    defaultConfig {
        applicationId = "com.buritelo.prova"
        minSdk = 29
        targetSdk = 36
        versionCode = 600
        versionName = "0.06.0"
        ndk {
            abiFilters += listOf("arm64-v8a", "x86_64")
        }
    }

    sourceSets {
        // A biblioteca Rust compilada pelo tools/ambiente/compilar-prova.ps1 (fica em build/, fora do git).
        getByName("main").jniLibs.directories.add(layout.buildDirectory.dir("rust-jniLibs").get().asFile.path)
    }
}
