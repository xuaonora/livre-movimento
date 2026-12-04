// SPDX-FileCopyrightText: 2026 Buritelo
// SPDX-License-Identifier: GPL-3.0-only
package com.buritelo.prova

import android.app.Activity
import android.os.Bundle
import android.view.Gravity
import android.widget.TextView

/** Uma tela que mostra uma conta feita em Rust: prova que Kotlin, NDK e Rust compilam juntos. */
class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // No meio da tela: desde o Android 15 o conteúdo desenha por baixo da barra do título.
        setContentView(
            TextView(this).apply {
                text = "Rust diz: 2 + 3 = ${soma(2, 3)}"
                textSize = 28f
                gravity = Gravity.CENTER
            },
        )
    }

    private external fun soma(a: Int, b: Int): Int

    companion object {
        init {
            System.loadLibrary("prova")
        }
    }
}
