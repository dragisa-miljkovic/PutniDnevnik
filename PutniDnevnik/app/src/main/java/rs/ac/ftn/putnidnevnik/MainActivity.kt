package rs.ac.ftn.putnidnevnik

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Surface
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import rs.ac.ftn.putnidnevnik.ui.theme.PutniDnevnikTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val viewModel = ViewModelProvider(this)[PutniDnevnikViewModel::class.java]

        setContent {
            PutniDnevnikTheme {
                Surface(modifier = Modifier.fillMaxSize()) {
                    val uiState by viewModel.uiState.collectAsStateWithLifecycle()

                    PutniDnevnikScreen(
                        uiState = uiState,
                        onOpisChange = viewModel::promeniOpis,
                        onLokacijaUcitana = viewModel::postaviLokaciju,
                        onUcitavanjeLokacijeChange = viewModel::promeniUcitavanjeLokacije,
                        onSlikaSnimljena = viewModel::postaviSliku,
                        onGreska = viewModel::prikaziGresku,
                        onOcistiGresku = viewModel::ocistiGresku
                    )
                }
            }
        }
    }
}
