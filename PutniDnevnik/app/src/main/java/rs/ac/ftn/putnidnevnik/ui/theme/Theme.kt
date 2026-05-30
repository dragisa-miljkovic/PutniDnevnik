package rs.ac.ftn.putnidnevnik.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val PutniDnevnikColors = lightColorScheme(
    primary = Color(0xFF006C4C),
    secondary = Color(0xFF4D6357),
    tertiary = Color(0xFF3E6374),
    background = Color(0xFFF8FBF6),
    surface = Color(0xFFF8FBF6)
)

@Composable
fun PutniDnevnikTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = PutniDnevnikColors,
        content = content
    )
}
