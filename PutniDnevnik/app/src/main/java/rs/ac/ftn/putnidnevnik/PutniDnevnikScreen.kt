package rs.ac.ftn.putnidnevnik

import android.Manifest
import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ElevatedCard
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import coil.compose.AsyncImage
import kotlinx.coroutines.launch
import java.util.Locale

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun PutniDnevnikScreen(
    uiState: PutniDnevnikUiState,
    onOpisChange: (String) -> Unit,
    onLokacijaUcitana: (Double, Double) -> Unit,
    onUcitavanjeLokacijeChange: (Boolean) -> Unit,
    onSlikaSnimljena: (Uri) -> Unit,
    onGreska: (String) -> Unit,
    onOcistiGresku: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val lokacijaHelper = remember(context) { LokacijaHelper(context.applicationContext) }
    var pripremljeniUri by remember { mutableStateOf<Uri?>(null) }

    val ucitajLokaciju = {
        scope.launch {
            onUcitavanjeLokacijeChange(true)
            try {
                val lokacija = lokacijaHelper.ucitajTrenutnuLokaciju()
                if (lokacija == null) {
                    onGreska("Локација тренутно није доступна.")
                } else {
                    onLokacijaUcitana(lokacija.latitude, lokacija.longitude)
                }
            } catch (e: SecurityException) {
                onGreska("Апликација нема дозволу за читање локације.")
            } catch (e: Exception) {
                onGreska(e.message ?: "Не могу да учитам тренутну локацију.")
            } finally {
                onUcitavanjeLokacijeChange(false)
            }
        }
    }

    val dozvoleLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestMultiplePermissions()
    ) { rezultati ->
        if (rezultati.values.any { it }) {
            ucitajLokaciju()
        } else {
            onGreska("Без дозволе за локацију приказујемо подразумевани град.")
        }
    }

    val kameraLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.TakePicture()
    ) { uspesno ->
        val uri = pripremljeniUri
        if (uspesno && uri != null) {
            onSlikaSnimljena(uri)
        } else if (!uspesno) {
            onGreska("Фотографија није снимљена.")
        }
    }

    Scaffold(
        modifier = modifier.fillMaxSize(),
        topBar = {
            TopAppBar(
                title = { Text("Путни дневник") }
            )
        }
    ) { padding ->
        Column(
            modifier = Modifier
                .padding(padding)
                .verticalScroll(rememberScrollState())
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            UvodnaKartica()

            if (uiState.greska != null) {
                ElevatedCard(modifier = Modifier.fillMaxWidth()) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Text(
                            text = uiState.greska,
                            color = MaterialTheme.colorScheme.error
                        )
                        TextButton(onClick = onOcistiGresku) {
                            Text("Сакриј поруку")
                        }
                    }
                }
            }

            LokacijaKartica(
                uiState = uiState,
                onUcitajLokacijuClick = {
                    if (imaDozvoluZaLokaciju(context)) {
                        ucitajLokaciju()
                    } else {
                        dozvoleLauncher.launch(
                            arrayOf(
                                Manifest.permission.ACCESS_FINE_LOCATION,
                                Manifest.permission.ACCESS_COARSE_LOCATION
                            )
                        )
                    }
                },
                onMapaClick = {
                    otvoriMapu(
                        context = context,
                        latitude = uiState.latitude,
                        longitude = uiState.longitude,
                        onGreska = onGreska
                    )
                }
            )

            VremeKartica(uiState = uiState)

            OutlinedTextField(
                value = uiState.opisPutovanja,
                onValueChange = onOpisChange,
                modifier = Modifier.fillMaxWidth(),
                label = { Text("Белешка са путовања") },
                minLines = 3
            )

            FotografijaKartica(
                slikaUri = uiState.slikaUri,
                onSlikajClick = {
                    try {
                        val uri = SlikaHelper.napraviUriZaSliku(context)
                        pripremljeniUri = uri
                        kameraLauncher.launch(uri)
                    } catch (e: Exception) {
                        onGreska("Не могу да припремим фајл за фотографију.")
                    }
                }
            )
        }
    }
}

@Composable
private fun UvodnaKartica() {
    Card(modifier = Modifier.fillMaxWidth()) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Text(
                text = "Један запис са пута",
                style = MaterialTheme.typography.titleLarge
            )
            Text(
                text = "Апликација чита временске податке преко REST API-ја, користи тренутну локацију и чува URI фотографије коју направи системска камера."
            )
        }
    }
}

@Composable
private fun LokacijaKartica(
    uiState: PutniDnevnikUiState,
    onUcitajLokacijuClick: () -> Unit,
    onMapaClick: () -> Unit
) {
    Card(modifier = Modifier.fillMaxWidth()) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Text(
                text = "Локација",
                style = MaterialTheme.typography.titleMedium
            )
            Text(uiState.nazivLokacije)
            Text(formatirajKoordinate(uiState.latitude, uiState.longitude))

            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Button(
                    onClick = onUcitajLokacijuClick,
                    enabled = !uiState.ucitavanjeLokacije
                ) {
                    Text(if (uiState.ucitavanjeLokacije) "Учитавање..." else "Моја локација")
                }

                OutlinedButton(
                    onClick = onMapaClick,
                    enabled = uiState.latitude != null && uiState.longitude != null
                ) {
                    Text("Отвори мапу")
                }
            }
        }
    }
}

@Composable
private fun VremeKartica(uiState: PutniDnevnikUiState) {
    Card(modifier = Modifier.fillMaxWidth()) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Text(
                text = "Време",
                style = MaterialTheme.typography.titleMedium
            )

            when {
                uiState.ucitavanjeVremena -> {
                    CircularProgressIndicator()
                }
                uiState.vreme != null -> {
                    Text("Температура: ${formatirajTemperaturu(uiState.vreme.temperaturaC)}")
                    Text("Ветар: ${formatirajVetar(uiState.vreme.brzinaVetra)}")
                    Text("Опис: ${uiState.vreme.opis}")
                    Text("Време мерења: ${uiState.vreme.vremeMerenja}")
                }
                else -> {
                    Text("Временски подаци још нису учитани.")
                }
            }
        }
    }
}

@Composable
private fun FotografijaKartica(
    slikaUri: Uri?,
    onSlikajClick: () -> Unit
) {
    Card(modifier = Modifier.fillMaxWidth()) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Text(
                text = "Фотографија",
                style = MaterialTheme.typography.titleMedium
            )

            if (slikaUri == null) {
                Text("Још није снимљена фотографија за овај запис.")
            } else {
                AsyncImage(
                    model = slikaUri,
                    contentDescription = "Фотографија са путовања",
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(220.dp),
                    contentScale = ContentScale.Crop
                )
            }

            Spacer(modifier = Modifier.height(4.dp))
            Button(onClick = onSlikajClick) {
                Text("Сними фотографију")
            }
        }
    }
}

private fun imaDozvoluZaLokaciju(context: Context): Boolean {
    val fine = ContextCompat.checkSelfPermission(
        context,
        Manifest.permission.ACCESS_FINE_LOCATION
    ) == PackageManager.PERMISSION_GRANTED
    val coarse = ContextCompat.checkSelfPermission(
        context,
        Manifest.permission.ACCESS_COARSE_LOCATION
    ) == PackageManager.PERMISSION_GRANTED

    return fine || coarse
}

private fun otvoriMapu(
    context: Context,
    latitude: Double?,
    longitude: Double?,
    onGreska: (String) -> Unit
) {
    if (latitude == null || longitude == null) {
        onGreska("Локација није доступна за приказ на мапи.")
        return
    }

    val uri = Uri.parse("geo:$latitude,$longitude?q=$latitude,$longitude(Путни дневник)")
    val intent = Intent(Intent.ACTION_VIEW, uri)

    try {
        context.startActivity(intent)
    } catch (e: ActivityNotFoundException) {
        onGreska("Није пронађена апликација за приказ мапе.")
    }
}

private fun formatirajKoordinate(latitude: Double?, longitude: Double?): String {
    if (latitude == null || longitude == null) {
        return "Координате нису доступне."
    }

    return String.format(Locale.US, "%.5f, %.5f", latitude, longitude)
}

private fun formatirajTemperaturu(temperatura: Double): String =
    String.format(Locale.US, "%.1f °C", temperatura)

private fun formatirajVetar(brzina: Double): String =
    String.format(Locale.US, "%.1f km/h", brzina)
