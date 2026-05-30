package rs.ac.ftn.putnidnevnik

class VremeRepository(
    private val api: VremeApi = MrezniKlijent.vremeApi
) {
    suspend fun ucitajTrenutnoVreme(latitude: Double, longitude: Double): PodaciOVremenu {
        val response = api.ucitajTrenutnoVreme(latitude = latitude, longitude = longitude)
        val trenutno = response.currentWeather ?: error("API није вратио тренутно време.")

        return PodaciOVremenu(
            temperaturaC = trenutno.temperature,
            brzinaVetra = trenutno.windSpeed,
            opis = opisVremena(trenutno.weatherCode),
            vremeMerenja = trenutno.time
        )
    }

    private fun opisVremena(kod: Int): String = when (kod) {
        0 -> "Ведро"
        1, 2, 3 -> "Делимично облачно"
        45, 48 -> "Магла"
        51, 53, 55 -> "Слаба киша"
        61, 63, 65 -> "Киша"
        71, 73, 75 -> "Снег"
        80, 81, 82 -> "Пљускови"
        95, 96, 99 -> "Олуја"
        else -> "Непознато време"
    }
}
