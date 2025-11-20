"use client";

import React from 'react';
import {Badge} from '@/components/ui/badge';

interface Props {
  estado?: string;
}

export function PedidoStatus({estado}: Props) {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'pendiente':
        return 'bg-yellow-100 text-yellow-800';
      case 'en_camino':
        return 'bg-blue-100 text-blue-800';
      case 'entregado':
        return 'bg-green-100 text-green-800';
      case 'cancelado':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const displayStatus = estado || 'pendiente';

  return (
    <Badge className={getStatusColor(displayStatus)}>
      {displayStatus.charAt(0).toUpperCase() + displayStatus.slice(1).replace('_', ' ')}
    </Badge>
  );
}

export default PedidoStatus;
