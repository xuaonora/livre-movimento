// SPDX-FileCopyrightText: 2026 Buritelo
// SPDX-License-Identifier: GPL-3.0-only
// Prova de compilação da B1: um app Android vazio que chama uma função em Rust. A C1 troca pelo app de verdade.
pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "prova"
include(":app")
