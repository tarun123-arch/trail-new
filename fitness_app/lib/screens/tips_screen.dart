import 'package:flutter/material.dart';

class Tip {
  final String id;
  final String title;
  final String description;
  final IconData icon;

  Tip({required this.id, required this.title, required this.description, required this.icon});
}

class TipsScreen extends StatelessWidget {
  const TipsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final List<Tip> tips = [
      Tip(
        id: '1',
        title: 'Stay Hydrated',
        description: 'Drink at least 8 glasses of water a day to keep your body hydrated and maintain energy levels during workouts.',
        icon: Icons.water_drop,
      ),
      Tip(
        id: '2',
        title: 'Warm Up',
        description: 'Always warm up for 5-10 minutes before starting your exercise routine to prevent injuries and prepare your muscles.',
        icon: Icons.local_fire_department,
      ),
      Tip(
        id: '3',
        title: 'Consistent Sleep',
        description: 'Aim for 7-9 hours of sleep per night. Recovery happens when you rest, making it crucial for fitness progress.',
        icon: Icons.bed,
      ),
      Tip(
        id: '4',
        title: 'Balanced Diet',
        description: 'Incorporate a mix of proteins, carbs, and healthy fats in your diet to fuel your workouts and recovery.',
        icon: Icons.restaurant,
      ),
    ];

    return GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        crossAxisSpacing: 16,
        mainAxisSpacing: 16,
        childAspectRatio: 0.85,
      ),
      itemCount: tips.length,
      itemBuilder: (context, index) {
        final tip = tips[index];
        return GestureDetector(
          onTap: () {
            Navigator.pushNamed(
              context,
              '/tip_detail',
              arguments: {
                'title': tip.title,
                'description': tip.description,
                'icon': tip.icon,
              },
            );
          },
          child: Hero(
            tag: tip.title,
            child: Card(
              child: Padding(
                padding: const EdgeInsets.all(16.0),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(
                      tip.icon,
                      size: 48,
                      color: Theme.of(context).primaryColor,
                    ),
                    const SizedBox(height: 16),
                    Text(
                      tip.title,
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}
