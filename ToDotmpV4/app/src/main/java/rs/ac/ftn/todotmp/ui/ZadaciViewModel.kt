package rs.ac.ftn.todotmp.ui

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.collect
import kotlinx.coroutines.flow.firstOrNull
import kotlinx.coroutines.launch
import rs.ac.ftn.todotmp.RepozitorijumZadataka
import rs.ac.ftn.todotmp.Zadatak
import rs.ac.ftn.todotmp.ui.detaljizadatka.DetaljiZadatkaUiState
import rs.ac.ftn.todotmp.ui.listazadataka.FilterZadataka
import rs.ac.ftn.todotmp.ui.listazadataka.ListaZadatakaUiState
import java.util.UUID

class ZadaciViewModel : ViewModel() {
    private val repozitorijum = RepozitorijumZadataka.get()

    private val _uiState = MutableStateFlow(ListaZadatakaUiState())
    val uiState: StateFlow<ListaZadatakaUiState> = _uiState.asStateFlow()

    private val pretraga = MutableStateFlow("")
    private val filter = MutableStateFlow(FilterZadataka.SVI)

    init {
        viewModelScope.launch {
            if (repozitorijum.brojZadataka() == 0) {
                pocetniZadaci().forEach { repozitorijum.dodajZadatak(it) }
            }

            combine(
                repozitorijum.getZadaci(),
                pretraga,
                filter
            ) { zadaci, tekstPretrage, izabraniFilter ->
                ListaZadatakaUiState(
                    zadaci = filtrirajZadatke(zadaci, tekstPretrage, izabraniFilter),
                    pretraga = tekstPretrage,
                    filter = izabraniFilter
                )
            }.collect { novoStanje ->
                _uiState.value = novoStanje
            }
        }
    }

    fun promeniPretragu(novaPretraga: String) {
        pretraga.value = novaPretraga
    }

    fun promeniFilter(noviFilter: FilterZadataka) {
        filter.value = noviFilter
    }

    fun promeniStatus(zadatakId: String) {
        viewModelScope.launch {
            val zadatak = repozitorijum.getZadatak(zadatakId).firstOrNull() ?: return@launch
            repozitorijum.azurirajZadatak(zadatak.copy(daLiJeResen = !zadatak.daLiJeResen))
        }
    }

    fun getZadatak(zadatakId: String): Flow<Zadatak?> =
        repozitorijum.getZadatak(zadatakId)

    fun sacuvaj(detalji: DetaljiZadatkaUiState) {
        if (detalji.naslov.isBlank()) return

        viewModelScope.launch {
            val zadatak = Zadatak(
                id = detalji.id ?: UUID.randomUUID().toString(),
                naslov = detalji.naslov,
                opis = detalji.opis,
                datumMillis = detalji.datumMillis,
                daLiJeResen = detalji.daLiJeResen
            )

            if (detalji.id == null) {
                repozitorijum.dodajZadatak(zadatak)
            } else {
                repozitorijum.azurirajZadatak(zadatak)
            }
        }
    }

    fun obrisi(zadatakId: String) {
        viewModelScope.launch {
            val zadatak = repozitorijum.getZadatak(zadatakId).firstOrNull() ?: return@launch
            repozitorijum.obrisiZadatak(zadatak)
        }
    }

    private fun filtrirajZadatke(
        zadaci: List<Zadatak>,
        tekstPretrage: String,
        filter: FilterZadataka
    ): List<Zadatak> {
        val tekst = tekstPretrage.trim()

        return zadaci
            .filter { zadatak ->
                tekst.isBlank() ||
                    zadatak.naslov.contains(tekst, ignoreCase = true) ||
                    zadatak.opis.contains(tekst, ignoreCase = true)
            }
            .filter { zadatak ->
                when (filter) {
                    FilterZadataka.SVI -> true
                    FilterZadataka.AKTIVNI -> !zadatak.daLiJeResen
                    FilterZadataka.RESENI -> zadatak.daLiJeResen
                }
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
