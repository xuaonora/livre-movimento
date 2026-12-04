// SPDX-FileCopyrightText: 2026 Buritelo
// SPDX-License-Identifier: GPL-3.0-only
//! Prova de compilação da B1: a função que o `MainActivity.soma` do app chama pelo JNI.

use std::ffi::c_void;

/// Soma dois números. O nome segue a regra do JNI: Java_<pacote>_<classe>_<função>.
///
/// # Safety
/// Só o Android chama, pelo JNI, com os ponteiros que ele mesmo criou; a função não usa nenhum.
#[unsafe(no_mangle)]
pub extern "system" fn Java_com_buritelo_prova_MainActivity_soma(
    _env: *mut c_void,
    _este: *mut c_void,
    a: i32,
    b: i32,
) -> i32 {
    a.wrapping_add(b)
}

#[cfg(test)]
mod testes {
    use super::*;

    #[test]
    fn soma_dois_numeros() {
        let nulo = std::ptr::null_mut();
        assert_eq!(
            Java_com_buritelo_prova_MainActivity_soma(nulo, nulo, 2, 3),
            5
        );
    }
}
