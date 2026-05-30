package rs.ac.ftn.todotmp.ui

import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import rs.ac.ftn.todotmp.Zadatak
import rs.ac.ftn.todotmp.ui.detaljizadatka.DetaljiZadatkaUiState
import rs.ac.ftn.todotmp.ui.listazadataka.ListaZadatakaUiState
import java.util.UUID

class ZadaciViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(ListaZadatakaUiState(zadaci = pocetniZadaci()))
    val uiState: StateFlow<ListaZadatakaUiState> = _uiState.asStateFlow()

    fun promeniStatus(zadatakId: String) {
        _uiState.update { state ->
            state.copy(
                zadaci = state.zadaci.map { zadatak ->
                    if (zadatak.id == zadatakId) {
                        zadatak.copy(daLiJeResen = !zadatak.daLiJeResen)
                    } else {
                        zadatak
                    }
                }
            )
        }
    }

    fun nadjiZadatak(zadatakId: String): Zadatak? =
        _uiState.value.zadaci.firstOrNull { it.id == zadatakId }

    fun sacuvaj(detalji: DetaljiZadatkaUiState) {
        if (detalji.naslov.isBlank()) return

        val zadatak = Zadatak(
            id = detalji.id ?: UUID.randomUUID().toString(),
            naslov = detalji.naslov,
            opis = detalji.opis,
            datumMillis = detalji.datumMillis,
            daLiJeResen = detalji.daLiJeResen
        )

        _uiState.update { state ->
            val postoji = state.zadaci.any { it.id == zadatak.id }
            state.copy(
                zadaci = if (postoji) {
                    state.zadaci.map { if (it.id == zadatak.id) zadatak else it }
                } else {
                    listOf(zadatak) + state.zadaci
                }
            )
        }
    }

    fun obrisi(zadatakId: String) {
        _uiState.update { state ->
            state.copy(zadaci = state.zadaci.filterNot { it.id == zadatakId })
        }
    }

    private fun pocetniZadaci(): List<Zadatak> {
        val danas = System.currentTimeMillis()
        val dan = 24 * 60 * 60 * 1000L

        return listOf(
        Zadatak(
            id = "1",
            naslov = "Припремити вежбе",
            opis = "Проверити примере и задатке за термин.",
            datumMillis = danas,
            daLiJeResen = false
        ),
        Zadatak(
            id = "2",
            naslov = "Обновити Compose state",
            opis = "remember, rememberSaveable и state hoisting.",
            datumMillis = danas + dan,
            daLiJeResen = true
        ),
        Zadatak(
            id = "3",
            naslov = "Написати домаћи",
            opis = "Задатак из ToDo блока.",
            datumMillis = danas + 2 * dan,
            daLiJeResen = false
        )
    )
    }
}
