package rs.ac.ftn.putnidnevnik

import android.content.Context
import android.net.Uri
import androidx.core.content.FileProvider
import java.io.File

object SlikaHelper {
    fun napraviUriZaSliku(context: Context): Uri {
        val direktorijum = File(context.cacheDir, "slike").also { it.mkdirs() }
        val fajl = File.createTempFile("putni-dnevnik-", ".jpg", direktorijum)

        return FileProvider.getUriForFile(
            context,
            "${context.packageName}.fileprovider",
            fajl
        )
    }
}
