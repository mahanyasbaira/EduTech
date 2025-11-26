import 'package:flutter/material.dart';

void main() {
  runApp(const EduTechApp());
}

class EduTechApp extends StatelessWidget {
  const EduTechApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Edu-Tech AI',
      home: Scaffold(
        appBar: AppBar(title: const Text('Edu-Tech AI Home')),
        body: const Center(child: Text('Mobile app scaffolding loaded.')),
      ),
    );
  }
}
