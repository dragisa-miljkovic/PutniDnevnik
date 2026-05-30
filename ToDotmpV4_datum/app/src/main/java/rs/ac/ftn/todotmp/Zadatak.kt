package rs.ac.ftn.todotmp

data class Zadatak(
    val id: String,
    val naslov: String,
    val opis: String,
    val datumMillis: Long,
    val daLiJeResen: Boolean
)
