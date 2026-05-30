package rs.ac.ftn.putnidnevnik

import android.annotation.SuppressLint
import android.content.Context
import android.location.Location
import com.google.android.gms.location.LocationServices
import com.google.android.gms.location.Priority
import kotlinx.coroutines.tasks.await

class LokacijaHelper(context: Context) {
    private val fusedLocationClient = LocationServices.getFusedLocationProviderClient(context)

    @SuppressLint("MissingPermission")
    suspend fun ucitajTrenutnuLokaciju(): Location? {
        val poslednjaLokacija = fusedLocationClient.lastLocation.await()
        if (poslednjaLokacija != null) {
            return poslednjaLokacija
        }

        return fusedLocationClient
            .getCurrentLocation(Priority.PRIORITY_BALANCED_POWER_ACCURACY, null)
            .await()
    }
}
