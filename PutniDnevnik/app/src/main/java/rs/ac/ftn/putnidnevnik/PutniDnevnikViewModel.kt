package rs.ac.ftn.putnidnevnik

import android.net.Uri
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import retrofit2.HttpException
import java.io.IOException

class PutniDnevnikViewModel(
    private val repository: VremeRepository = VremeRepository()
) : ViewModel() {
    private val _uiState = MutableStateFlow(PutniDnevnikUiState())
    val uiState = _uiState.asStateFlow()

    init {
        ucitajVreme(latitude = 45.2671, longitude = 19.8335, nazivLokacije = "Нови Сад")
    }

    fun promeniOpis(opis: String) {
        _uiState.update { it.copy(opisPutovanja = opis) }
    }

    fun postaviSliku(uri: Uri) {
        _uiState.update { it.copy(slikaUri = uri, greska = null) }
    }

    fun postaviLokaciju(latitude: Double, longitude: Double) {
        ucitajVreme(
            latitude = latitude,
            longitude = longitude,
            nazivLokacije = "Тренутна локација"
        )
    }

    fun promeniUcitavanjeLokacije(ucitavanje: Boolean) {
        _uiState.update { it.copy(ucitavanjeLokacije = ucitavanje) }
    }

    fun prikaziGresku(poruka: String) {
        _uiState.update { it.copy(greska = poruka) }
    }

    fun ocistiGresku() {
        _uiState.update { it.copy(greska = null) }
    }

    private fun ucitajVreme(latitude: Double, longitude: Double, nazivLokacije: String) {
        viewModelScope.launch {
            _uiState.update {
                it.copy(
                    nazivLokacije = nazivLokacije,
                    latitude = latitude,
                    longitude = longitude,
                    ucitavanjeVremena = true,
                    greska = null
                )
            }

            try {
                val vreme = repository.ucitajTrenutnoVreme(latitude = latitude, longitude = longitude)
                _uiState.update {
                    it.copy(
                        vreme = vreme,
                        ucitavanjeVremena = false
                    )
                }
            } catch (e: IOException) {
                _uiState.update {
                    it.copy(
                        ucitavanjeVremena = false,
                        greska = "Не могу да учитам временске податке. Проверите интернет везу."
                    )
                }
            } catch (e: HttpException) {
                _uiState.update {
                    it.copy(
                        ucitavanjeVremena = false,
                        greska = "Сервис за временске податке тренутно није доступан."
                    )
                }
            } catch (e: Exception) {
                _uiState.update {
                    it.copy(
                        ucitavanjeVremena = false,
                        greska = e.message ?: "Дошло је до неочекиване грешке."
                    )
                }
            }
        }
    }
}
