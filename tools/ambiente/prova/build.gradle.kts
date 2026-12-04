// SPDX-FileCopyrightText: 2026 Buritelo
// SPDX-License-Identifier: GPL-3.0-only
// As versões vêm de tools/ambiente/versoes.toml; tools/ambiente/versoes.py confere que batem.
buildscript {
    dependencies {
        // O plugin do Android 9 já traz o Kotlin; esta linha fixa a versão do Kotlin que ele usa.
        classpath("org.jetbrains.kotlin:kotlin-gradle-plugin:2.5.0")
    }
}

plugins {
    id("com.android.application") version "9.5.3" apply false
}
