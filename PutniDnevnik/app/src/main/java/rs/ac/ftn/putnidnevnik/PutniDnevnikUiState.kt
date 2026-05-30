package rs.ac.ftn.putnidnevnik

import android.net.Uri

data class PutniDnevnikUiState(
    val nazivLokacije: String = "Нови Сад",
    val latitude: Double? = null,
    val longitude: Double? = null,
    val vreme: PodaciOVremenu? = null,
    val opisPutovanja: String = "",
    val slikaUri: Uri? = null,
    val ucitavanjeVremena: Boolean = false,
    val ucitavanjeLokacije: Boolean = false,
    val greska: String? = null
)
