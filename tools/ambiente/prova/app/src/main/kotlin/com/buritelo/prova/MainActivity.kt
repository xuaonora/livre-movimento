// SPDX-FileCopyrightText: 2026 Buritelo
// SPDX-License-Identifier: GPL-3.0-only
package com.buritelo.prova

import android.app.Activity
import android.os.Bundle
import android.widget.TextView

/** Uma tela que mostra uma conta feita em Rust: prova que Kotlin, NDK e Rust compilam juntos. */
class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(TextView(this).apply { text = "Rust diz: 2 + 3 = ${soma(2, 3)}" })
    }

    private external fun soma(a: Int, b: Int): Int

    companion object {
        init {
            System.loadLibrary("prova")
        }
    }
}
